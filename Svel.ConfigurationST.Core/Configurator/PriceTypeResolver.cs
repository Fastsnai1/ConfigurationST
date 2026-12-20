using Microsoft.Extensions.Logging;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Core.Configurator
{
    public class PriceTypeResolver : IPriceTypeResolver
    {
        private const string ClassC = "Класс С";
        private const string ClassD = "Класс D";
        private const string RegulationTypePBV = "ПБВ";
        private string _errorsMessage;

        private readonly PriceType[] _priceTypes;
        //private readonly ILogger<PriceTypeResolver> _logger;

        /// <summary>
        /// Инициализирует резолвер со справочником прайсов и логгером.
        /// </summary>
        public PriceTypeResolver(PriceType[] priceTypes /*, ILogger<PriceTypeResolver> logger*/ )
        {
            //_logger = logger ?? throw new ArgumentNullException(nameof(logger));
            _priceTypes = priceTypes;
        }

        /// <summary>
        /// Определяет номер прайса (1-5) для конфигурации.
        /// Возвращает -1 в двух случаях: конфигурация содержит некорректные данные
        /// (детали — в GetErrorsMessage) либо конфигурация корректна, но не отнесена
        /// ни к одному прайсу.
        /// </summary>
        public int DeterminePriceType(Configuration config)
        {
            _errorsMessage = "";
            if (config is null)
                throw new ArgumentNullException(nameof(config));

            // Шаг 1: Валидация с сбором ошибок
            var errors = ValidateForPriceEligibility(config);
            if (errors.Count > 0)
            {
                // некорректные данные: диагностируем каждое поле, а не подменяем ошибку разбора нулём
                _errorsMessage = "Некорректные данные конфигурации";
                foreach (KeyValuePair<string, string> er in errors)
                {
                    _errorsMessage += $": {er.Key} — {er.Value}";
                }
                return -1;
            }

            // Шаг 2: Стандартная логика определения прайса (1-5)
            var isClassC = string.Equals(config.ClassEffect, ClassC, StringComparison.Ordinal);
            var isClassD = string.Equals(config.ClassEffect, ClassD, StringComparison.Ordinal);
            var isAl = IsAluminum(config.WindingsMaterialFull);
            var isCu = IsCopper(config.WindingsMaterialFull);
            var isCuAndAl = IsCopperAndAl(config.WindingsMaterialFull);
            var voltagePrimary = ParseDouble(config.VoltagePrimary);
            var power = ParseDouble(config.Power);

            if (isClassC && isAl) return 1;
            if (isClassC && isCu || isClassD) return 2;

            if (!isClassC && Math.Abs(voltagePrimary - 20.0) < 0.01)
            {
                if (isAl) return 3;
                if (power > 0 && power <= 160) return 3;
            }

            if (!isClassC && (
                Math.Abs(voltagePrimary - 6.0) < 0.01 ||
                Math.Abs(voltagePrimary - 6.3) < 0.01 ||
                Math.Abs(voltagePrimary - 10.0) < 0.01 ||
                Math.Abs(voltagePrimary - 10.5) < 0.01))
            {
                if (power > 0 && power < 160 && isCuAndAl) return 5;
                if (isCu) return 4;
                if (isAl && power >= 160) return 5;
            }

            // корректная конфигурация, но ни одно из условий прайсов1-5 не выполнено
            _errorsMessage = "Корректная конфигурация не отнесена ни к одному прайсу";
            return -1;
        }

        /// <summary>
        /// Проверяет конфигурацию на соответствие базовым критериям прайсов.
        /// Возвращает словарь ошибок: ключ = название поля/проверки, значение = фактическое значение.
        /// Пустой словарь означает, что конфигурация валидна.
        /// </summary>
        /// <param name="config">Конфигурация для проверки.</param>
        /// <returns>Словарь ошибок. Пустой — если конфигурация проходит все проверки.</returns>
        public Dictionary<string, string> ValidateForPriceEligibility(Configuration config)
        {
            var errors = new Dictionary<string, string>();

            if (config is null)
            {
                errors.Add("Configuration", "null");
                return errors;
            }

            // Проверка 1: Тип регулировки должен быть ПБВ
            if (!IsRegulationTypePbv(config.TypeReg))
            {
                errors.Add("TypeReg", config.TypeReg ?? "null");
            }

            // Проверка 2: Спецсимволы в VoltagePrimary
            if (ContainsForbiddenVoltageSymbols(config.VoltagePrimary))
            {
                errors.Add("VoltagePrimary", config.VoltagePrimary ?? "null");
            }

            // Проверка 3: Спецсимволы в VoltageSecondary
            if (ContainsForbiddenVoltageSymbols(config.VoltageSecondary))
            {
                errors.Add("VoltageSecondary", config.VoltageSecondary ?? "null");
            }

            // Проверка 4: RegulationFull должен содержать 2x2.5
            if (!ContainsStandardRegulation(config.RegulationFull))
            {
                errors.Add("RegulationFull", config.RegulationFull ?? "null");
            }

            // Проверка 5: Фазы должны быть 3
            if (config.PhasesQuantity != 3)
            {
                errors.Add("PhasesQuantity", config.PhasesQuantity.ToString());
            }

            // Проверка 6: числовые поля — обязательны и должны разбираться как числа
            if (string.IsNullOrWhiteSpace(config.Power))
            {
                errors["Power"] = "не заполнено";
            }
            else if (!TryParseDouble(config.Power, out _))
            {
                errors["Power"] = "не является числом: '" + config.Power + "'";
            }

            if (string.IsNullOrWhiteSpace(config.VoltagePrimary))
            {
                errors["VoltagePrimary"] = "не заполнено";
            }
            else if (!TryParseDouble(config.VoltagePrimary, out _))
            {
                errors["VoltagePrimary"] = "не является числом: '" + config.VoltagePrimary + "'";
            }

            return errors;
        }

        #region Validation Helpers

        private static bool IsRegulationTypePbv(string? typeReg)
        {
            if (string.IsNullOrWhiteSpace(typeReg)) return false;
            return string.Equals(typeReg.Trim(), RegulationTypePBV, StringComparison.OrdinalIgnoreCase);
        }

        private static bool ContainsForbiddenVoltageSymbols(string? voltage)
        {
            if (string.IsNullOrWhiteSpace(voltage)) return false;
            return voltage.Contains('/') || voltage.Contains('-') || voltage.Contains('\\');
        }

        private static bool ContainsStandardRegulation(string? regulationFull)
        {
            if (string.IsNullOrWhiteSpace(regulationFull)) return false;
            return regulationFull.Contains("2x2.5", StringComparison.OrdinalIgnoreCase)
                || regulationFull.Contains("2x2,5", StringComparison.OrdinalIgnoreCase);
        }

        #endregion

        #region Material & Parse Helpers

        private static bool IsAluminum(string? material)
        {
            if (string.IsNullOrWhiteSpace(material)) return false;
            return material.Contains("Al", StringComparison.OrdinalIgnoreCase) && !material.Contains("Cu", StringComparison.OrdinalIgnoreCase);
        }

        private static bool IsCopper(string? material)
        {
            if (string.IsNullOrWhiteSpace(material)) return false;
            return material.Contains("Cu", StringComparison.OrdinalIgnoreCase)
                 && !material.Contains("Al", StringComparison.OrdinalIgnoreCase);
        }
        private static bool IsCopperAndAl(string? material)
        {
            if (string.IsNullOrWhiteSpace(material)) return false;
            return material.Contains("Cu/Al", StringComparison.OrdinalIgnoreCase);
        }

        /// <summary>
        /// Пытается разобрать строку как число (допускается запятая в качестве разделителя).
        /// Возвращает false, если строка не является числом: вызывающий код обязан
        /// диагностировать такую ошибку, а не подменять её нулём.
        /// </summary>
        private static bool TryParseDouble(string? value, out double result)
        {
            result = 0;
            if (string.IsNullOrWhiteSpace(value)) return false;

            // Заменяем запятую на точку для корректного парсинга в InvariantCulture
            var normalizedValue = value.Replace(',', '.');

            return double.TryParse(normalizedValue, NumberStyles.Any,
                CultureInfo.InvariantCulture, out result);
        }

        private static double ParseDouble(string? value)
        {
            TryParseDouble(value, out var result);
            return result;
        }

        #endregion

        /// <summary>
        /// Возвращает запись справочника PriceType по номеру (1-5).
        /// </summary>
        public PriceType? GetPriceTypeByNumber(int priceNumber)
        {
            if (priceNumber < 1 || priceNumber > 5) return null;
            return _priceTypes.FirstOrDefault(p => p.PriceTypeNumber == priceNumber && p.IsActive);
        }

        /// <summary>
        /// Возвращает фиксированное название прайса для конфигурации.
        /// </summary>
        public string GetPriceName(Configuration config)
        {
            var priceNumber = DeterminePriceType(config);
            if (priceNumber == -1)
                return "Не соответствует ни одному прайсу";

            var priceType = GetPriceTypeByNumber(priceNumber);
            return priceType?.Name ?? $"СТ.Price-{priceNumber}.?.?.?";
        }
        public string GetErrorsMessage() {  return _errorsMessage; }
    }
}