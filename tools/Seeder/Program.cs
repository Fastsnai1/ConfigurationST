using System.Globalization;
using System.Text;
using ClosedXML.Excel;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using Svel.ConfigurationST.DAL;
using Svel.ConfigurationST.Entities.Configurator;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;
using Svel.Integration.Zacazchik.Models;

namespace Seeder;

/// <summary>
/// Одноразовый инструмент подготовки данных дипломного проекта.
///   export "&lt;connectionString&gt;"  — выгрузка таблиц схемы configurator из SQL Server в data/seed/*.json
///   build                         — сборка data/configurator.db из data/seed/*.json + OV JSON + price.xlsx
/// </summary>
internal static class Program
{
    private const string DefaultExportConnectionString =
        "Server=ekb-protrans;Database=PRO_TRANS_DEV;Trusted_Connection=True;TrustServerCertificate=True;";

    private static async Task<int> Main(string[] args)
    {
        try
        {
            switch (args.FirstOrDefault())
            {
                case "export":
                    return await ExportAsync(args.ElementAtOrDefault(1) ?? DefaultExportConnectionString);
                case "build":
                    return await BuildAsync();
                default:
                    Console.WriteLine("Использование:");
                    Console.WriteLine("  dotnet run --project tools/Seeder -- export \"<connectionString>\"");
                    Console.WriteLine("  dotnet run --project tools/Seeder -- build");
                    return 1;
            }
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine($"ОШИБКА: {ex.Message}");
            for (var inner = ex.InnerException; inner != null; inner = inner.InnerException)
            {
                Console.Error.WriteLine($"  -> {inner.Message}");
            }
            return 1;
        }
    }

    #region export: SQL Server -> data/seed/*.json

    private static readonly string[] ExportTables =
    [
        "Conf_TypeValue", "Conf_TypeParam", "Conf_Param", "Conf_Rule", "Conf_RuleCondition",
        "OptionType", "PriceType", "OptionName", "ZipMaterial", "OptionZip",
        "ZipColection", "Configuration", "PossibleConfiguration",
    ];

    private static async Task<int> ExportAsync(string connectionString)
    {
        var seedDir = Path.Combine(DbPathResolver.FindRepoRoot(), "data", "seed");
        Directory.CreateDirectory(seedDir);

        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync();
        Console.WriteLine($"Подключение к {connection.DataSource}/{connection.Database} выполнено.");

        foreach (var table in ExportTables)
        {
            var rows = new List<Dictionary<string, object?>>();
            using var command = new SqlCommand($"SELECT * FROM [configurator].[{table}]", connection);
            using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                var row = new Dictionary<string, object?>(StringComparer.OrdinalIgnoreCase);
                for (var i = 0; i < reader.FieldCount; i++)
                {
                    row[reader.GetName(i)] = reader.IsDBNull(i) ? null : reader.GetValue(i);
                }
                rows.Add(row);
            }

            var path = Path.Combine(seedDir, table + ".json");
            await File.WriteAllTextAsync(path, JsonConvert.SerializeObject(rows, Formatting.Indented));
            Console.WriteLine($"export {table}: {rows.Count} строк -> {Path.GetFileName(path)}");
        }

        Console.WriteLine("Экспорт завершён.");
        return 0;
    }

    #endregion export: SQL Server -> data/seed/*.json

    #region build: data/seed/*.json + OV + prices -> SQLite

    private static async Task<int> BuildAsync()
    {
        var root = DbPathResolver.FindRepoRoot();
        var dataDir = Path.Combine(root, "data");
        var seedDir = Path.Combine(dataDir, "seed");
        if (!Directory.Exists(seedDir))
        {
            Console.Error.WriteLine($"Не найден каталог {seedDir}. Сначала выполните команду export.");
            return 1;
        }

        var connectionString = DbPathResolver.Resolve("Data Source=data/configurator.db");
        var dbFile = new SqliteConnectionStringBuilder(connectionString).DataSource;
        foreach (var file in new[] { dbFile, dbFile + "-wal", dbFile + "-shm" })
        {
            if (File.Exists(file)) File.Delete(file);
        }

        var options = new DbContextOptionsBuilder<ConfiguratorDbContextMain>()
            .UseSqlite(connectionString)
            .Options;
        using var db = new ConfiguratorDbContextMain(options);
        await db.Database.MigrateAsync();
        Console.WriteLine($"Создана схема БД: {dbFile}");

        // Порядок вставки по внешним ключам; записи с «висячими» FK пропускаются каскадно
        await InsertAsync<Conf_Dir_TypeValue>(db, seedDir, "Conf_TypeValue");
        await InsertAsync<Conf_Dir_TypeParam>(db, seedDir, "Conf_TypeParam");

        var paramIds = await InsertFilteredAsync<Conf_Dir_Param>(db, seedDir, "Conf_Param",
            p => p.TypeParamFK != Guid.Empty, p => p.Id);

        var ruleIds = await InsertFilteredAsync<Conf_Dir_Rule>(db, seedDir, "Conf_Rule",
            r => r.SelectParamFK != Guid.Empty && paramIds.Contains(r.SelectParamFK), r => r.Id);

        await InsertFilteredAsync<Conf_Dir_RuleCondition>(db, seedDir, "Conf_RuleCondition",
            c => ruleIds.Contains(c.RuleFk)
                 && (c.ParentParamFK == Guid.Empty || paramIds.Contains(c.ParentParamFK)), c => c.Id);

        var optionTypeIds = await InsertReturningIdsAsync<OptionType>(db, seedDir, "OptionType", t => t.Id);
        var priceTypeIds = await InsertReturningIdsAsync<PriceType>(db, seedDir, "PriceType", t => t.Id);

        var optionNameIds = await InsertFilteredAsync<OptionName>(db, seedDir, "OptionName",
            n => optionTypeIds.Contains(n.OptionTypeFk), n => n.Id);

        // ZipMaterial: Designation NOT NULL + unique — записи без обозначения и дубликаты отбрасываем
        var zipMaterialIds = await InsertFilteredAsync<ZipMaterial>(db, seedDir, "ZipMaterial",
            CreateDistinctBy<ZipMaterial>(z => z.Designation?.Trim() ?? "")
                .And(z => !string.IsNullOrWhiteSpace(z.Designation)), z => z.Id);

        var optionZipIds = await InsertFilteredAsync<OptionZip>(db, seedDir, "OptionZip",
            CreateDistinctBy<OptionZip>(z => z.Designation?.Trim() ?? "")
                .And(z => z.OptionNameFk != Guid.Empty && optionNameIds.Contains(z.OptionNameFk)
                          && !string.IsNullOrWhiteSpace(z.Designation)),
            z => z.Id);

        await InsertFilteredAsync<ZipColection>(db, seedDir, "ZipColection",
            CreateDistinctBy<ZipColection>(c => $"{c.OptionZipFk}:{c.ZipMaterialFk}")
                .And(c => optionZipIds.Contains(c.OptionZipFk) && zipMaterialIds.Contains(c.ZipMaterialFk)),
            c => c.Id);

        var configurationIds = await InsertFilteredAsync<Configuration>(db, seedDir, "Configuration",
            CreateDistinctBy<Configuration>(c => c.ProductName?.Trim() ?? "")
                .And(c => !string.IsNullOrWhiteSpace(c.ProductName))
                .And(c => c.PriceTypeFk == null || priceTypeIds.Contains(c.PriceTypeFk.Value)),
            c => c.Id);

        await InsertFilteredAsync<PossibleConfiguration>(db, seedDir, "PossibleConfiguration",
            p => configurationIds.Contains(p.ConfigurationFk) && optionZipIds.Contains(p.OptionZipFk), p => p.Id);

        // Реестр ОВ: загружаются все файлы экспорта (OV_CT_REESTR_OIT_VIEW_*.json),
        // дедупликация по NumberOV — приоритет у первого файла
        var ovFiles = Directory.GetFiles(dataDir, "OV_CT_REESTR_OIT_VIEW_*.json").OrderBy(f => f).ToArray();
        if (ovFiles.Length == 0)
        {
            Console.Error.WriteLine("Не найдены файлы экспорта реестра ОВ (OV_CT_REESTR_OIT_VIEW_*.json).");
            return 1;
        }
        var seenNumberOv = new HashSet<string>(StringComparer.Ordinal);
        var ovRecords = new List<TransformerView>();
        foreach (var ovFile in ovFiles)
        {
            var fileRecords = LoadOvRecords(ovFile);
            var added = 0;
            foreach (var record in fileRecords)
            {
                if (record.NumberOV == null || seenNumberOv.Add(record.NumberOV))
                {
                    ovRecords.Add(record);
                    added++;
                }
            }
            Console.WriteLine($"OV {Path.GetFileName(ovFile)}: {fileRecords.Count} записей, добавлено новых {added}");
        }
        db.TransformerView.AddRange(ovRecords);
        await db.SaveChangesAsync();
        db.ChangeTracker.Clear();
        Console.WriteLine($"TransformerView: всего {ovRecords.Count} записей");

        // Прайс-лист из xlsx
        var priceFile = Path.Combine(dataDir, "price.xlsx");
        if (!File.Exists(priceFile))
        {
            Console.Error.WriteLine($"Не найден файл {priceFile}.");
            return 1;
        }
        var prices = LoadPrices(priceFile);
        db.PriceList.AddRange(prices);
        await db.SaveChangesAsync();
        db.ChangeTracker.Clear();
        Console.WriteLine($"PriceList: {prices.Count} записей");

        Console.WriteLine($"Готово: {dbFile}");
        return 0;
    }

    private static Task InsertAsync<T>(ConfiguratorDbContextMain db, string seedDir, string tableName)
        where T : class
        => LoadAndInsertAsync<T>(db, seedDir, tableName, null, null);

    /// <summary>
    /// Предикат дедупликации: пропускает только первые вхождения ключа
    /// (для unique-индексов вроде ZipMaterial.Designation).
    /// </summary>
    private static Func<T, bool> CreateDistinctBy<T>(Func<T, string> keySelector)
    {
        var seen = new HashSet<string>(StringComparer.Ordinal);
        return item => seen.Add(keySelector(item));
    }

    private static Func<T, bool> And<T>(this Func<T, bool> first, Func<T, bool> second)
        => item => first(item) && second(item);

    private static async Task<HashSet<Guid>> InsertReturningIdsAsync<T>(ConfiguratorDbContextMain db, string seedDir, string tableName,
        Func<T, Guid> idSelector)
        where T : class
    {
        var (rows, _) = await LoadAndInsertAsync<T>(db, seedDir, tableName, null, idSelector);
        return rows.Select(idSelector).ToHashSet();
    }

    private static async Task<HashSet<Guid>> InsertFilteredAsync<T>(ConfiguratorDbContextMain db, string seedDir, string tableName,
        Func<T, bool> predicate, Func<T, Guid> idSelector)
        where T : class
    {
        var (rows, _) = await LoadAndInsertAsync<T>(db, seedDir, tableName, predicate, idSelector);
        return rows.Select(idSelector).ToHashSet();
    }

    private static async Task<(List<T> Rows, int Skipped)> LoadAndInsertAsync<T>(ConfiguratorDbContextMain db, string seedDir, string tableName,
        Func<T, bool>? predicate, Func<T, Guid>? idSelector = null)
        where T : class
    {
        var path = Path.Combine(seedDir, tableName + ".json");
        if (!File.Exists(path))
        {
            Console.WriteLine($"ПРОПУСК {tableName}: нет файла {Path.GetFileName(path)}");
            return ([], 0);
        }

        var rows = LoadSeedFile<T>(path);
        var total = rows.Count;
        if (predicate != null) rows = rows.Where(predicate).ToList();
        var skipped = total - rows.Count;
        if (skipped > 0)
            Console.WriteLine($"{tableName}: пропущено записей ({skipped} из {total})");

        if (rows.Count > 0)
        {
            db.Set<T>().AddRange(rows);
            try
            {
                await db.SaveChangesAsync();
            }
            catch (Exception ex)
            {
                throw new InvalidOperationException($"Ошибка сохранения таблицы {tableName}: {ex.Message}", ex);
            }
            db.ChangeTracker.Clear();
        }
        Console.WriteLine($"{tableName}: {rows.Count} строк");
        return (rows, skipped);
    }

    /// <summary>
    /// Поддерживает два формата: чистый JSON-массив [...]
    /// и формат экспорта: строка-маркер + {"items": [...]}.
    /// Перед парсингом чинит переводы строк, попавшие внутрь токенов
    /// (чисел и ключевых слов) при экспорте.
    /// </summary>
    private static List<T> LoadSeedFile<T>(string path)
    {
        var text = RepairJson(File.ReadAllText(path));
        // Служебная первая строка экспорта (JSON_F52E2B61-...) перед основным JSON
        var jsonStart = text.IndexOfAny(['{', '[']);
        if (jsonStart > 0) text = text[jsonStart..];

        var token = JToken.Parse(text);
        var array = token.Type switch
        {
            JTokenType.Array => (JArray)token,
            JTokenType.Object => token["items"] as JArray
                ?? throw new InvalidDataException($"В {path} нет массива items"),
            _ => throw new InvalidDataException($"Неожиданный формат файла {path}"),
        };
        SanitizeStrings(array);
        return array.ToObject<List<T>>() ?? [];
    }

    /// <summary>
    /// Убирает переводы строк внутри токенов: если слева и справа от перевода
    /// буква/цифра — он разорвал число или ключевое слово ( ArtId:67↵69220,
    /// tru↵e ), перевод просто удаляется; иначе заменяется на пробел.
    /// </summary>
    private static string RepairJson(string text)
    {
        var sb = new StringBuilder(text.Length);
        for (var i = 0; i < text.Length; i++)
        {
            var c = text[i];
            if (c == '\r') continue;
            if (c == '\n')
            {
                if (sb.Length == 0) continue;
                var prev = sb[^1];
                var next = i + 1 < text.Length ? text[i + 1] : '\0';
                if (IsTokenChar(prev) && IsTokenChar(next)) continue;
                sb.Append(' ');
                continue;
            }
            sb.Append(c);
        }
        return sb.ToString();
    }

    private static bool IsTokenChar(char c) => char.IsLetterOrDigit(c) || c == '_';

    /// <summary>
    /// В экспорте встречаются переводы строк внутри строковых значений
    /// (например, разорванный переносом строки Guid) — они ломают десериализацию.
    /// </summary>
    private static void SanitizeStrings(JToken token)
    {
        switch (token)
        {
            case JValue v when v.Type == JTokenType.String && v.Value is string s:
                var cleaned = s.Replace("\r", "").Replace("\n", "").Replace("\t", " ").Trim();
                // Перенос строки мог разорвать Guid — восстанавливаем без пробелов
                if (cleaned.Contains('-') && Guid.TryParse(cleaned.Replace(" ", ""), out _))
                {
                    cleaned = cleaned.Replace(" ", "");
                }
                if (cleaned != s) v.Value = cleaned;
                break;
            case JArray a:
                foreach (var item in a) SanitizeStrings(item);
                break;
            case JObject o:
                foreach (var prop in o.Properties()) SanitizeStrings(prop.Value);
                break;
        }
    }

    #endregion build: data/seed/*.json + OV + prices -> SQLite

    #region OV JSON -> TransformerView

    private static List<TransformerView> LoadOvRecords(string path)
    {
        var root = JObject.Parse(File.ReadAllText(path));
        var array = root.Properties().FirstOrDefault()?.Value as JArray
            ?? throw new InvalidDataException("Неожиданная структура файла экспорта ОВ");

        var result = new List<TransformerView>(array.Count);
        foreach (var token in array)
        {
            if (token is not JObject record) continue;
            result.Add(MapOvRecord(record));
        }
        return result;
    }

    private static TransformerView MapOvRecord(JObject r)
    {
        var v = new TransformerView
        {
            Id = Guid.NewGuid(),
            Prefix = Str(r, "PREFIX"),
            PR_SHIN = Bool(r, "PR_SHIN"),
            SeismicStability = NumOrStr(r, "SEISMICSTABILITY"),
            DateReg = Date(r, "DATEREG"),
            TypeTransformer = Str(r, "TYPETRANSFORMER"),
            NumberOV = Str(r, "NUMBEROV"),
            NumberTS = Str(r, "NUMBERTS"),
            ClassEffect = Str(r, "CLASSEFFECT"),
            Frequency = Dbl(r, "FREQUENCY"),
            Power = Str(r, "POWER"),
            PowerFull = Str(r, "POWERFULL"),
            VoltagePrimary = Str(r, "VOLTAGEPRIMARY"),
            VoltageSecondary = Str(r, "VOLTAGESECONDARY"),
            GroupTrans = Str(r, "GROUPTRANS"),
            PhasesQuantity = Int(r, "PHASESQUANTITY"),
            ConnectionGroup_IdZK = IntOrNull(r, "CONNECTIONGROUP_IDZK"),
            ConnectionGroup = Str(r, "CONNECTIONGROUP"),
            WindingsMaterialHVW = Str(r, "WINDINGSMATERIALHVW"),
            WindingsMaterialLVW = Str(r, "WINDINGSMATERIALLVW"),
            WindingsMaterialFull = Str(r, "WINDINGSMATERIALFULL"),
            VN_PROV_FULL = Str(r, "VN_PROV_FULL"),
            NN_PROV_FULL = Str(r, "NN_PROV_FULL"),
            ParallelCoilsQuantityHVW = Int(r, "PARALLELCOILSQUANITYHVW"),
            ParallelCoilsQuantityLVW = Int(r, "PARALLELCOILSQUANITYLVW"),
            ExecutionHVW_IdZK = IntOrNull(r, "EXECUTIONHVW_IDZK"),
            ExecutionLVW_IdZK = IntOrNull(r, "EXECUTIONLVW_IDZK"),
            ExecutionHVW = Str(r, "EXECUTIONHVW"),
            ExecutionLVW = Str(r, "EXECUTIONLVW"),
            UK = Str(r, "UK"),
            PXX = Dbl(r, "PXX"),
            PKZ = Dbl(r, "PKZ"),
            IXX = Dbl(r, "IXX"),
            IP = Str(r, "IP"),
            TypeReg = Str(r, "TYPEREG"),
            PBV_steps_UP = Int(r, "PBV_STEPS_UP"),
            PBV_steps_DOWN = Int(r, "PBV_STEPS_DOWN"),
            PBV_percent = Dbl(r, "PBV_PERCENT"),
            RegulationFull = Str(r, "REGULATIONFULL"),
            Length = Str(r, "LENGTH"),
            Width = Str(r, "WIDTH"),
            Height = Str(r, "HEIGHT"),
            LWH = Str(r, "LWH"),
            Weight = Dbl(r, "WIGTH"),
            TypeBKT = Str(r, "TYPEBKT"),
            TypeBKT_IdZK = IntOrNull(r, "TYPEBKT_IDZK"),
            ThermalProtectionCabinet = Bool(r, "THERMALPROTECTIONCABINET"),
            Fuse = Bool(r, "FUSE"),
            OPN = Bool(r, "OPN"),
            Rinks = Bool(r, "RINKS"),
            VibrationIsolators = Bool(r, "VIBRATIONISOLATORS"),
            TypeOfVentilation = Dbl(r, "TYPEOFVENTILATION"),
            Ventilation = Str(r, "VENTILATION"),
            WeightOil = Dbl(r, "WIGTHOIL"),
            ClimaticPerformance = Str(r, "KLYM_ISP"),
            PlacementCategorycode = Str(r, "CATEG"),
            // Значение по умолчанию как в модели: без него фильтр по классу температуры
            // в SQLite (в отличие от InMemory) сравнивал бы колонку NULL и не находил записи
            TemperatureClasscode = "F/F",
        };
        return v;
    }

    private static string? Str(JObject o, string key)
    {
        var t = o[key];
        return t == null || t.Type == JTokenType.Null ? null : t.ToString();
    }

    private static string? NumOrStr(JObject o, string key)
    {
        var t = o[key];
        if (t == null || t.Type == JTokenType.Null) return null;
        return t.Type is JTokenType.Integer or JTokenType.Float
            ? Convert.ToString(t, CultureInfo.InvariantCulture)!
            : t.ToString();
    }

    private static double Dbl(JObject o, string key)
    {
        var t = o[key];
        if (t == null || t.Type == JTokenType.Null) return 0;
        if (t.Type is JTokenType.Integer or JTokenType.Float) return t.Value<double>();
        var s = t.ToString().Replace('\u00A0', ' ').Trim().Replace(" ", "");
        if (s.Contains(',') && !s.Contains('.')) s = s.Replace(',', '.');
        return double.TryParse(s, NumberStyles.Float, CultureInfo.InvariantCulture, out var d) ? d : 0;
    }

    private static int Int(JObject o, string key) => IntOrNull(o, key) ?? 0;

    private static int? IntOrNull(JObject o, string key)
    {
        var t = o[key];
        if (t == null || t.Type == JTokenType.Null) return null;
        if (t.Type is JTokenType.Integer) return t.Value<int>();
        return int.TryParse(t.ToString(), out var i) ? i : null;
    }

    private static bool Bool(JObject o, string key)
    {
        var t = o[key];
        if (t == null || t.Type == JTokenType.Null) return false;
        return t.Type switch
        {
            JTokenType.Boolean => t.Value<bool>(),
            JTokenType.Integer => t.Value<int>() != 0,
            _ => bool.TryParse(t.ToString(), out var b) && b,
        };
    }

    private static DateTime Date(JObject o, string key)
    {
        var t = o[key];
        if (t == null || t.Type == JTokenType.Null) return default;
        return t.Type == JTokenType.Date
            ? t.Value<DateTime>()
            : (DateTime.TryParse(t.ToString(), CultureInfo.InvariantCulture,
                   DateTimeStyles.RoundtripKind, out var d) ? d : default);
    }

    #endregion OV JSON -> TransformerView

    #region price.xlsx -> PriceList

    private static List<PriceList> LoadPrices(string path)
    {
        using var workbook = new XLWorkbook(path);
        var sheet = workbook.Worksheets.First();

        var designationCol = 0;
        var priceCol = 0;
        foreach (var cell in sheet.Row(1).CellsUsed())
        {
            var header = cell.GetString().Trim();
            if (header.Equals("Designation", StringComparison.OrdinalIgnoreCase)) designationCol = cell.Address.ColumnNumber;
            if (header.Equals("Price", StringComparison.OrdinalIgnoreCase)) priceCol = cell.Address.ColumnNumber;
        }
        if (designationCol == 0 || priceCol == 0)
        {
            throw new InvalidDataException("В price.xlsx не найдены столбцы Designation и Price");
        }

        var result = new List<PriceList>();
        var seen = new HashSet<string>(StringComparer.Ordinal);
        var rowNumber = 2;
        while (true)
        {
            var designation = sheet.Cell(rowNumber, designationCol).GetString().Trim();
            if (string.IsNullOrEmpty(designation)) break;
            if (seen.Add(designation))
            {
                result.Add(new PriceList
                {
                    Designation = designation,
                    Price = ParsePrice(sheet.Cell(rowNumber, priceCol)),
                });
            }
            rowNumber++;
        }
        return result;
    }

    private static double ParsePrice(IXLCell cell)
    {
        if (cell.IsEmpty()) return 0;
        if (cell.DataType == XLDataType.Number) return cell.GetDouble();
        var s = cell.GetString().Replace('\u00A0', ' ').Trim().Replace(" ", "");
        if (s.Contains(',') && !s.Contains('.')) s = s.Replace(',', '.');
        return double.TryParse(s, NumberStyles.Float, CultureInfo.InvariantCulture, out var d) ? d : 0;
    }

    #endregion price.xlsx -> PriceList
}
