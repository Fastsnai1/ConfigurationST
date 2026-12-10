using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.Core.Configurator;
using Svel.ConfigurationST.DAL;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;
using Svel.ConfigurationST.Models.ZC;
using System.Net.Mime;

namespace Svel.ConfigurationST.WebApiEndpoint.Controllers.Configurator
{
    /// <summary>
    /// Методы для работы с формой МП конфигуратора и создания правил в ней
    /// </summary>
    [ApiController]
    [Produces(MediaTypeNames.Application.Json)]
    [Route("configurator-api/v1/options-constructor")]
    public class ConfiguratorOptionsConstructorApiController : ControllerBase
    {
        private readonly ConfiguratorDbContextMain _dbCtx;
        private readonly ViewCTInMamoryContext _dbView;

        /// <summary>Конструкторская часть добавления опций к ОВ</summary>
        public ConfiguratorOptionsConstructorApiController(ConfiguratorDbContextMain dbCtx, ViewCTInMamoryContext dbView)
        {
            _dbCtx = dbCtx;
            _dbView = dbView;
        }
        [HttpGet("chaeld-params")]
        public async Task<IActionResult?> ChaeldParams(Guid idParam)
        {
            var param = await _dbCtx.Conf_Param
                .Include(e => e.RuleConditions)
                .ThenInclude(e => e.Rule)
                .ThenInclude(e => e.SelectParam)
                .FirstOrDefaultAsync();
            return Ok(param);
        }

        /// <summary>
        /// Зарегистрировать Тип опции
        /// </summary>
        /// <param name="name">название типа опции</param>
        /// <returns></returns>
        [HttpPost("option-type")]
        public async Task<IActionResult?> AddOptionType(string name = "катки")
        {
            try
            {
                var result = new OptionType()
                {
                    Name = name,
                };
                _dbCtx.OptionType.Add(result);
                await _dbCtx.SaveChangesAsync();
                return Ok(new
                {
                    massege = "Успешно",
                    element = result
                });
            }
            catch (Exception ex)
            {
                var innerException = ex.InnerException;

                // Обработка для SQL Server (код ошибки 2627 или 2601)
                if (innerException is SqlException sqlEx && (sqlEx.Number == 2627 || sqlEx.Number == 2601))
                {
                    return Conflict("Запись с такими уникальными данными уже существует.");
                }
                return BadRequest(ex.InnerException.Message);
            }
        }

        /// <summary>
        /// Зарегистрировать Тип опции
        /// </summary>
        /// <param name="name">название типа опции</param>
        /// <param name="optionTypeId"></param>
        /// <returns></returns>
        [HttpPost("option-name")]
        public async Task<IActionResult?> AddOptionName(string name, Guid optionTypeId)
        {
            try
            {
                var optionType = await _dbCtx.OptionType
                    .FirstOrDefaultAsync(e => e.Id == optionTypeId);
                if (optionType == null) { return BadRequest("Не выбран тип"); }
                var result = new OptionName()
                {
                    Name = name,
                    OptionType = optionType
                };
                _dbCtx.OptionName.Add(result);
                await _dbCtx.SaveChangesAsync();
                return Ok(new
                {
                    massege = "Успешно",
                    element = result
                });
            }
            catch (Exception ex)
            {
                var innerException = ex.InnerException;

                // Обработка для SQL Server (код ошибки 2627 или 2601)
                if (innerException is SqlException sqlEx && (sqlEx.Number == 2627 || sqlEx.Number == 2601))
                {
                    return Conflict("Запись с такими уникальными данными уже существует.");
                }
                return BadRequest(ex.InnerException.Message);
            }
        }

        /// <summary>
        /// Зарегистрировать ЗИП
        /// </summary>
        /// <param name="zip">Номер ЗИП</param>
        /// <param name="optionNameId">Id Названия</param>
        /// <returns></returns>
        [HttpPost("option-zip")]
        public async Task<IActionResult?> AddOptionZip(OptionZip zip, Guid optionNameId)
        {
            try
            {
                var optionName = await _dbCtx.OptionName
                    .Include(x => x.OptionType)
                    .FirstOrDefaultAsync(e => e.Id == optionNameId);
                //var result = new OptionZip()
                //{
                //    OptionType = optionType,
                //    Name = zip.Name,
                //    Designation = zip.Designation,
                //    ArtId = zip.ArtId,
                //    MeasurementUnit = zip.MeasurementUnit,
                //};
                if (optionName.Name.ToLower() == "нет")
                {
                    return BadRequest("В 'Нет' нельзя зарегистрировать ЗИП");
                }
                zip.OptionName = optionName;
                var result = zip;
                _dbCtx.OptionZip.Add(zip);
                await _dbCtx.SaveChangesAsync();
                return Ok(new
                {
                    massege = "Успешно",
                    element = result
                });
            }
            catch (Exception ex)
            {
                var innerException = ex.InnerException;

                // Обработка для SQL Server (код ошибки 2627 или 2601)
                if (innerException is SqlException sqlEx && (sqlEx.Number == 2627 || sqlEx.Number == 2601))
                {
                    return Conflict("Запись с такими уникальными данными уже существует.");
                }
                return BadRequest(ex.InnerException.Message);
            }
        }

        /// <summary>
        /// Create material ZIP
        /// </summary>
        /// <param name="material">Designetion</param>
        /// <returns></returns>
        [HttpPost("material")]
        public async Task<IActionResult?> AddMaterial(ZipMaterial material)
        {
            try
            {
                var result = material;
                _dbCtx.ZipMaterial.Add(material);
                await _dbCtx.SaveChangesAsync();
                return Ok(new
                {
                    massege = "Успешно",
                    element = result
                });
            }
            catch (Exception ex)
            {
                var innerException = ex.InnerException;

                // Обработка для SQL Server (код ошибки 2627 или 2601)
                if (innerException is SqlException sqlEx && (sqlEx.Number == 2627 || sqlEx.Number == 2601))
                {
                    return Conflict("Запись с такими уникальными данными уже существует.");
                }
                return BadRequest(ex.InnerException.Message);
            }
        }

        /// <summary>
        /// Добавить матерьял в состав ЗИП
        /// </summary>
        /// <param name="colection">Параметры элемента колекции</param>
        /// <param name="materialId">materialId</param>
        /// <param name="zipId">zipId</param>
        /// <returns></returns>
        [HttpPost("material-colection")]
        public async Task<IActionResult?> AddMaterialToColection(
            [FromBody] ZipColection colection, [FromQuery] Guid materialId, [FromQuery] Guid zipId)
        {
            try
            {
                var material = await _dbCtx.ZipMaterial.FirstOrDefaultAsync(e => e.Id == materialId);
                var zip = await _dbCtx.OptionZip.FirstOrDefaultAsync(e => e.Id == zipId);
                if (colection.Quantity < 1)
                {
                    return BadRequest("Количество не может быть меньше 1");
                }
                colection.OptionZip = zip;
                colection.ZipMaterial = material;
                var result = colection;
                _dbCtx.ZipColection.Add(colection);
                await _dbCtx.SaveChangesAsync();
                return Ok(new
                {
                    massege = "Успешно",
                    element = result
                });
            }
            catch (Exception ex)
            {
                var innerException = ex.InnerException;

                // Обработка для SQL Server (код ошибки 2627 или 2601)
                if (innerException is SqlException sqlEx && (sqlEx.Number == 2627 || sqlEx.Number == 2601))
                {
                    return Conflict("Данный материал уже есть в ЗИП");
                }
                return BadRequest(ex.InnerException.Message);
            }
        }

        /// <summary>
        /// Удаление ЗИП
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        [HttpDelete("option-zip")]
        public async Task<IActionResult> DeleteZip(Guid id)
        {
            try
            {
                OptionZip zip = new() { Id = id };
                var zipToBD = _dbCtx.OptionZip
                    .Include(e => e.ZipColections).AsNoTracking()
                    .FirstOrDefault(e => e.Id == id);
                foreach (var item in zipToBD.ZipColections)
                {
                    ZipColection el = new() { Id = item.Id };
                    _dbCtx.ZipColection.Attach(el);
                    _dbCtx.ZipColection.Remove(el);
                }
                await _dbCtx.SaveChangesAsync();
                _dbCtx.OptionZip.Attach(zip);
                _dbCtx.OptionZip.Remove(zip);
                await _dbCtx.SaveChangesAsync();

                return Ok(new
                {
                    massege = "Успешно",
                    element = id
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex);
                throw;
            }
        }

        /// <summary>
        /// update Zip
        /// </summary>
        /// <param name="id"></param>
        /// <param name="newName"></param>
        /// <returns></returns>
        [HttpPut("option-zip")]
        public async Task<IActionResult> UpdateZip([FromQuery] Guid id, [FromBody] string newName)
        {
            var zip = await _dbCtx.OptionZip.FirstOrDefaultAsync(e => e.Id == id);
            zip.Name = newName;
            await _dbCtx.SaveChangesAsync();

            return Ok(new
            {
                massege = "Успешно",
                element = zip
            });
        }

        /// <summary>
        /// Создать или дополнить конфигурацию
        /// </summary>
        /// <param name="configurationUI">Объект конфигурации из UI</param>
        /// <returns></returns>
        [HttpPost("configuration")]
        public async Task<IActionResult?> AddConfiguration(Configuration configurationUI)
        {
            try
            {
                var result = await _dbCtx.Configuration
                    .Include(e => e.PossibleConfigurations)
                    .ThenInclude(e => e.OptionZip)
                    .FirstOrDefaultAsync();
                if (result != null)
                {
                    result.PossibleConfigurations = configurationUI.PossibleConfigurations;
                }
                if (result == null)
                {
                    result = new Configuration()
                    {
                        ProductName = configurationUI.ProductName,
                        PossibleConfigurations = configurationUI.PossibleConfigurations,
                    };
                    _dbCtx.Configuration.Add(result);
                }
                await _dbCtx.SaveChangesAsync();
                return Ok("Успешно!");
            }
            catch (Exception er)
            {
                return BadRequest(er);
                throw;
            }
        }

        /// <summary>
        /// Создать новую конфигурацию
        /// </summary>
        /// <param name="confBaseParam"></param>
        /// <param name="optionZipId"></param>
        /// <param name="addOrEx"></param>
        /// <returns></returns>
        [HttpPost("configuration-short")]
        public async Task<IActionResult?> AddConfigurationShort(Configuration confBaseParam, Guid optionZipId, bool addOrEx)
        {
            try
            {
                var ovView = await _dbView.TransformerView
                    .FirstOrDefaultAsync(e => e.NumberOV == confBaseParam.ProductName);
                if (ovView?.IP != "00")
                {
                    return BadRequest($"Базовый трансформатор длжен иметь IP00 а не {ovView?.IP}");
                }
                
                PriceType[] priceTypes = await _dbCtx.PriceType
                    .Where(p => p.IsActive)
                    .OrderBy(p => p.PriceTypeNumber)
                    .ToArrayAsync();
                PriceTypeResolver priceTypeResolver = new([]); ;
                var priceTypeNumber = priceTypeResolver.DeterminePriceType(confBaseParam);
                if (priceTypeNumber == -1)
                {
                    return BadRequest(priceTypeResolver.GetErrorsMessage());
                }
                var conf = await _dbCtx.Configuration
                    .FirstOrDefaultAsync(e => e.ProductName == confBaseParam.ProductName);
                var zip = await _dbCtx.OptionZip
                    .Include(e => e.OptionName)
                    .ThenInclude(e => e.OptionType)
                    .FirstOrDefaultAsync(e => e.Id == optionZipId);
                if (conf == null)
                {
                    conf = new Configuration()
                    {
                        ProductName = confBaseParam.ProductName,
                        Power = confBaseParam.Power,
                        VoltagePrimary = confBaseParam.VoltagePrimary,
                        VoltageSecondary = confBaseParam.VoltageSecondary,
                        UK = confBaseParam.UK,
                        WindingsMaterialFull = confBaseParam.WindingsMaterialFull,
                        PhasesQuantity = confBaseParam.PhasesQuantity,
                        ConnectionGroup = confBaseParam.ConnectionGroup,
                        ClassEffect = confBaseParam.ClassEffect,
                        Frequency = confBaseParam.Frequency,
                        GroupTrans = confBaseParam.GroupTrans,
                        TypeReg = confBaseParam.TypeReg,
                        RegulationFull = confBaseParam.RegulationFull,
                        PriceType = priceTypes.FirstOrDefault(e => e.PriceTypeNumber == priceTypeNumber),
                    };
                }

                var posConf = new PossibleConfiguration()
                {
                    AddOrExclude = addOrEx,
                    Configuration = conf,
                    OptionZip = zip,
                };
                if (!ConfiguratorAction.CanItBeAddOrExcluded(posConf, ovView))
                {
                    return BadRequest($"{ConfiguratorAction.GetErrMessageAddOrEx(addOrEx)}");
                }
                _dbCtx.PossibleConfiguration.Add(posConf);
                //conf.IsReadyToWork = ConfiguratorAction.IsFullConfiguration(conf, ovView);
                if (conf == null)
                {
                    _dbCtx.Configuration.Add(conf);
                }

                _dbCtx.SaveChanges();
                var option = new OptionToCrm()
                {
                    NumberZip = posConf.OptionZip.Designation,
                    Name = posConf.OptionZip.OptionName.Name,
                    NameType = posConf.OptionZip.OptionName.OptionType.Name,
                    AddOrExclude = posConf.AddOrExclude
                };
                return Ok(new
                {
                    massege = "Успешно",
                    element = conf,
                    newOption = option,
                });
            }
            catch (Exception er)
            {
                return BadRequest(er);
                throw;
            }
        }

        /// <summary>
        /// Удаление одной конфигурации у ОВ
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        [HttpDelete("possible-conf")]
        public async Task<IActionResult> DeletePossibleConf(Guid id)
        {
            var posConf = _dbCtx.PossibleConfiguration
                .Include(e => e.Configuration).AsNoTracking()
                .FirstOrDefault(e => e.Id == id);

            PossibleConfiguration element = new() { Id = id };
            _dbCtx.PossibleConfiguration.Attach(element);
            _dbCtx.PossibleConfiguration.Remove(element);
            if (posConf != null)
            {
                var ovView = await _dbView.TransformerView.FirstOrDefaultAsync(e => e.NumberOV == posConf.Configuration.ProductName);
                var conf = await _dbCtx.Configuration
                    .Include(e => e.PossibleConfigurations)
                    .ThenInclude(e => e.OptionZip)
                    .ThenInclude(e => e.OptionName)
                    .ThenInclude(e => e.OptionType)
                    .FirstOrDefaultAsync(e => e.ProductName == posConf.Configuration.ProductName);
                conf.IsReadyToWork = ConfiguratorAction.IsFullConfiguration(conf, ovView);
            }
            await _dbCtx.SaveChangesAsync();

            return Ok(new
            {
                massege = "Успешно",
                element = id
            });
        }

        [HttpGet("all-conf")]
        public async Task<IActionResult?> AllConfiguration()
        {
            try
            {
                var result = await _dbCtx.Configuration
                    .Include(e => e.PossibleConfigurations)
                    .ThenInclude(e => e.OptionZip)
                    .ThenInclude(e => e.OptionName)
                    .ThenInclude(e => e.OptionType)
                    .ToListAsync();
                return Ok(result);
            }
            catch (Exception e)
            {
                return BadRequest(e);
            }
        }

        [HttpGet("blocks")]
        public async Task<IActionResult?> AllBlocks()
        {
            return Ok(new
            {
                OptionType = await _dbCtx.OptionType.AsNoTracking().ToArrayAsync(),
                OptionName = await _dbCtx.OptionName.AsNoTracking().ToArrayAsync(),
                OptionZip = await _dbCtx.OptionZip.AsNoTracking().ToArrayAsync(),
                ZipMaterial = await _dbCtx.ZipMaterial.AsNoTracking().ToArrayAsync(),
                ZipColection = await _dbCtx.ZipColection.AsNoTracking().ToArrayAsync(),
                PossibleConfiguration = await _dbCtx.PossibleConfiguration.AsNoTracking().ToArrayAsync(),
                Configuration = await _dbCtx.Configuration.AsNoTracking().ToArrayAsync(),
            });
        }

        [HttpGet("conf-crm")]
        public async Task<IActionResult?> ConfigurationToCRM(string numberOV)
        {
            var confToBD = await _dbCtx.Configuration
                    .Include(e => e.PossibleConfigurations)
                    .ThenInclude(e => e.OptionZip)
                    .ThenInclude(e => e.OptionName)
                    .ThenInclude(e => e.OptionType)
                    .FirstOrDefaultAsync(e => e.ProductName == numberOV);

            var confResult = new ConfigurationToCRM()
            {
                NumberOV = numberOV,
                Options = new(),
            };
            if (confToBD == null)
            {
                return Ok(confResult);
            }
            confResult.IsReadyToWork = confToBD.IsReadyToWork;
            foreach (var item in confToBD.PossibleConfigurations)
            {
                var option = new OptionToCrm()
                {
                    Id = item.Id,
                    NumberZip = item.OptionZip.Designation,
                    Name = item.OptionZip.OptionName.Name,
                    NameType = item.OptionZip.OptionName.OptionType.Name,
                    AddOrExclude = item.AddOrExclude,
                    MeasurementUnit = item.OptionZip.MeasurementUnit
                };
                confResult.Options.Add(option);
            }
            return Ok(confResult);
        }

        [HttpPost("conf-category")]
        public async Task<IActionResult?> ConfigurationToCategory(Configuration confToUI)
        {
            PriceTypeResolver resovPrice = new([]);
            var numberPrice = resovPrice.DeterminePriceType(confToUI); 
            var confToBD = await _dbCtx.Configuration
                    .Include(e => e.PriceType)
                    .Include(e => e.PossibleConfigurations)
                    .ThenInclude(e => e.OptionZip)
                    .ThenInclude(e => e.OptionName)
                    .ThenInclude(e => e.OptionType)
                    .FirstOrDefaultAsync(e =>
                    e.Power == confToUI.Power &&
                    e.UK == confToUI.UK &&
                    //e.WindingsMaterialFull == confToUI.WindingsMaterialFull &&
                    e.PhasesQuantity == confToUI.PhasesQuantity &&
                    e.Frequency == confToUI.Frequency &&
                    //e.ClassEffect == confToUI.ClassEffect &&
                    //e.ConnectionGroup == confToUI.ConnectionGroup &&
                    e.GroupTrans == confToUI.GroupTrans &&
                    e.PriceType.PriceTypeNumber == numberPrice
                    //e.TypeReg == confToUI.TypeReg &&
                    //e.RegulationFull == confToUI.RegulationFull
                    //e.VoltageSecondary == confToUI.VoltageSecondary &&
                    //e.VoltagePrimary == confToUI.VoltagePrimary
                    );

            var confResult = new ConfigurationToCRM()
            {
                NumberOV = confToUI.ProductName,
                Options = new(),
            };
            if (confToBD == null/* || confToUI.ClassEffect != "Класс С"*/)
            {
                return Ok(confResult);
            }

            confResult.NumberOV = confToBD.ProductName;
            confResult.IsReadyToWork = true;
            foreach (var item in confToBD.PossibleConfigurations)
            {
                var option = new OptionToCrm()
                {
                    Id = item.Id,
                    NumberZip = item.OptionZip.Designation,
                    Name = item.OptionZip.OptionName.Name,
                    NameType = item.OptionZip.OptionName.OptionType.Name,
                    AddOrExclude = item.AddOrExclude,
                    MeasurementUnit = item.OptionZip.MeasurementUnit
                };
                confResult.Options.Add(option);
            }
            return Ok(confResult);
        }
    }
}