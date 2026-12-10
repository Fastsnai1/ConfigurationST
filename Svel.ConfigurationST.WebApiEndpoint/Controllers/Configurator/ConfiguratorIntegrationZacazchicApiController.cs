using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Svel.Integration.Zacazchik;
using Svel.Integration.Zacazchik.Models;
using Svel.ConfigurationST.DAL;
using System.Net.Mime;

namespace Svel.ConfigurationST.WebApiEndpoint.Controllers.Configurator
{
    /// <summary>
    /// Методы для работы с формой МП конфигуратора и создания правил в ней
    /// </summary>
    [ApiController]
    [Produces(MediaTypeNames.Application.Json)]
    [Route("configurator-api/v1/intgr/zacazchik")]
    public class ConfiguratorIntegrationZacazchicApiController : ControllerBase
    {
        private readonly ViewCTInMamoryContext _dbCtx;

        /// <summary></summary>
        public ConfiguratorIntegrationZacazchicApiController(ViewCTInMamoryContext dbCtx)
        {
            _dbCtx = dbCtx;
        }

        [HttpGet("ct-view")]
        public async Task<IActionResult?> View50()
        {
            try
            {
                IEnumerable<TransformerView>? result = _dbCtx.TransformerView.Take(50).ToList();
                if (result.Count() < 49)
                {
                    var repo = new ZacazchikRepo();
                    result = repo.GetZakazchikView(repo._query50).Result;
                }
                //var test = _dbCtx.Conf_Param.AsQueryable();
                //test = test.Where(e => e.Value == "20").AsQueryable();
                //var res = test.ToArray();
                return Ok(result);
            }
            catch (Exception e)
            {
                return BadRequest(e);
            }
        }

        [HttpGet("ct-view-all")]
        public async Task<IActionResult?> AllView()
        {
            try
            {
                IEnumerable<TransformerView>? result = _dbCtx.TransformerView.Take(40).ToList();
                if (result.Count() < 39)
                {
                    var repo = new ZacazchikRepo();
                    var fullView = repo.GetZakazchikView().Result;
                    if (fullView != null)
                    {
                        _dbCtx.TransformerView.AddRange(fullView);
                        _dbCtx.SaveChanges();
                    }
                }

                return Ok("good!");
            }
            catch (Exception e)
            {
                return BadRequest(e);
            }
        }

        /// <summary>
        /// get one Number OV
        /// </summary>
        /// <param name="numberOV"></param>
        /// <returns></returns>
        [HttpGet("any")]
        public async Task<IActionResult?> Any(string numberOV)
        {
            var result = await _dbCtx.TransformerView.FirstOrDefaultAsync(e => e.NumberOV == numberOV);
            return Ok(result);
        }

        /// <summary>
        /// Провека вх
        /// </summary>
        /// <param name="numberOV1"></param>
        /// <param name="numberOV2"></param>
        /// <returns></returns>
        [HttpGet("ov-same-price")]
        public async Task<IActionResult?> OVFromTheSamePriceList(string numberOV1, string numberOV2)
        {
            var ov1 = await _dbCtx.TransformerView.FirstOrDefaultAsync(e => e.NumberOV == numberOV1);
            var ov2 = await _dbCtx.TransformerView.FirstOrDefaultAsync(e => e.NumberOV == numberOV1);
            var power = (ov1.Power == ov2.Power) ? true : false;
            var uk = (ov1.UK == ov2.UK) ? true : false;
            if (uk && power)
            {
                return Ok(true);
            }
            return Ok(false);
        }

        /// <summary>
        /// Добавление объекта расчета в кэш приложения(RAM)
        /// </summary>
        /// <returns></returns>
        [HttpPost("filtred")]
        [Consumes(MediaTypeNames.Application.Json)]
        public async Task<IActionResult?> FilterView([FromBody] TransformerView filter)
        {
            try
            {
                IQueryable<TransformerView> query = _dbCtx.TransformerView.AsQueryable();

                #region Filters

                TransformerView[] resultList;
                if (!string.IsNullOrEmpty(filter.NumberOV))
                {
                    query = query.Where(e => e.NumberOV.Contains(filter.NumberOV));
                }
                if (!string.IsNullOrEmpty(filter.NumberTS))
                {
                    query = query.Where(e => e.NumberTS.Contains(filter.NumberTS));
                }
                if (!string.IsNullOrEmpty(filter.RequestNumber))
                {
                    query = query.Where(e => e.RequestNumber.Contains(filter.RequestNumber));
                }
                if (!string.IsNullOrEmpty(filter.TypeTransformer))
                {
                    query = query.Where(e => e.TypeTransformer.StartsWith(filter.TypeTransformer + "-"));
                }

                if (!string.IsNullOrEmpty(filter.ClassEffect))
                {
                    query = query.Where(e => e.ClassEffect == filter.ClassEffect);
                }
                if (filter.PhasesQuantity != 0)
                {
                    query = query.Where(e => e.PhasesQuantity == filter.PhasesQuantity);
                }
                if (filter.Frequency != 0)
                {
                    query = query.Where(e => e.Frequency == filter.Frequency);
                }
                if (!string.IsNullOrEmpty(filter.Power))
                {
                    query = query.Where(e => e.Power == filter.Power);
                }
                if (!string.IsNullOrEmpty(filter.VoltagePrimary))
                {
                    query = query.Where(e => e.VoltagePrimary == filter.VoltagePrimary);
                }
                if (!string.IsNullOrEmpty(filter.VoltageSecondary))
                {
                    query = query.Where(e => e.VoltageSecondary == filter.VoltageSecondary);
                }

                if (!string.IsNullOrEmpty(filter.GroupTrans))
                {
                    query = query.Where(e => e.GroupTrans == filter.GroupTrans);
                }

                if (!string.IsNullOrEmpty(filter.ConnectionGroup))
                {
                    query = query.Where(e => e.ConnectionGroup == filter.ConnectionGroup);
                }

                if (!string.IsNullOrEmpty(filter.UK))
                {
                    query = query.Where(e => e.UK == filter.UK);
                }

                if (!string.IsNullOrEmpty(filter.TypeReg))
                {
                    query = query.Where(e => e.TypeReg == filter.TypeReg);
                }

                if (!string.IsNullOrEmpty(filter.RegulationFull))
                {
                    query = query.Where(e => e.RegulationFull == filter.RegulationFull);
                }
                if (!string.IsNullOrEmpty(filter.WindingsMaterialFull))
                {
                    query = query.Where(e => e.WindingsMaterialFull == filter.WindingsMaterialFull);
                }
                if (!string.IsNullOrEmpty(filter.PlacementCategorycode))
                {
                    query = query.Where(e => e.PlacementCategorycode == filter.PlacementCategorycode);
                }
                if (!string.IsNullOrEmpty(filter.ClimaticPerformance))
                {
                    if (filter.ClimaticPerformance == "У" || filter.ClimaticPerformance == "УХЛ")
                    {
                        query = query.Where(e => e.ClimaticPerformance == "У" ||
                            e.ClimaticPerformance == "УХЛ");
                    }
                    else
                    {
                        query = query.Where(e => e.ClimaticPerformance == filter.ClimaticPerformance);
                    }
                }
                if (!string.IsNullOrEmpty(filter.SeismicStability))
                {
                    query = query.Where(e => e.SeismicStability == filter.SeismicStability);
                }
                if (!string.IsNullOrEmpty(filter.TemperatureClasscode) && string.IsNullOrEmpty(filter.RequestNumber))
                {
                    query = query.Where(e => e.TemperatureClasscode.Contains(filter.TemperatureClasscode));
                }
                #endregion Filters

                if (!string.IsNullOrEmpty(filter.IP))
                {
                    query = query.Where(e => e.IP == filter.IP);
                }
                if (!string.IsNullOrEmpty(filter.ExecutionHVW))
                {
                    if (filter.ExecutionHVW == "без дополнительных шин")
                    {
                        query = query.Where(e => e.ExecutionHVW == filter.ExecutionHVW ||
                                            e.ExecutionHVW == "без шин");
                    }
                    else
                    {
                        query = query.Where(e => e.ExecutionHVW == filter.ExecutionHVW);
                    }
                }
                if (!string.IsNullOrEmpty(filter.ExecutionLVW))
                {
                    if (filter.ExecutionLVW == "без дополнительных шин")
                    {
                        query = query.Where(e => e.ExecutionLVW == filter.ExecutionLVW ||
                                            e.ExecutionLVW == "без шин");
                    }
                    else
                    {
                        query = query.Where(e => e.ExecutionLVW == filter.ExecutionLVW);
                    }
                }
                if (!string.IsNullOrEmpty(filter.Ventilation))
                {
                    if (filter.Ventilation == "Нет")
                    {
                        query = query.Where(e => e.Ventilation == filter.Ventilation || e.Ventilation == null);
                    }
                    else {
                        query = query.Where(e => e.Ventilation != "Нет" && e.Ventilation != null);
                    }
                }

                resultList = query.Take(30)
                    .GroupBy(x => new { x.NumberOV, x.NumberTS, x.RequestNumber })
                    .Select(g => g.First())
                    .ToArray();
                return Ok(resultList);
            }
            catch (Exception e)
            {
                return BadRequest(e);
                throw;
            }
        }
    }
}