using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;
using Svel.ConfigurationST.Entities.Configurator;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;
using System.Net.Mime;

namespace Svel.ConfigurationST.WebApiEndpoint.Controllers.Configurator
{
    /// <summary>
    /// Методы для работы с формой МП конфигуратора и создания правил в ней
    /// </summary>
    [ApiController]
    [Produces(MediaTypeNames.Application.Json)]
    [Route("configurator-api/v1/application-tables")]
    public class ConfiguratorApplicationTableApiConroller : ControllerBase
    {
        private readonly ConfiguratorDbContextMain _dbCtx;

        /// <summary></summary>
        public ConfiguratorApplicationTableApiConroller(ConfiguratorDbContextMain dbCtx)
        {
            _dbCtx = dbCtx;
        }

        /// <summary>
        /// Добавление раздела параметров
        /// </summary>
        /// <param name="typeValueName">Название типа параметров раздела</param>
        /// <param name="name">Название раздела например мощность</param>
        /// <param name="isInputParam"></param>
        [HttpPost("type-param")]
        public async Task<IActionResult?> AddTypeParam(string typeValueName, string name, bool isInputParam)
        {
            try
            {
                var typeValue = await _dbCtx.Conf_TypeValue.FirstOrDefaultAsync(e => e.Name == typeValueName);
                var dublicat = await _dbCtx.Conf_TypeParam.FirstOrDefaultAsync(e => e.Name == name);
                if (dublicat != null)
                {
                    return BadRequest("Данный тип уже существует");
                }
                var result = new Conf_Dir_TypeParam()
                {
                    Name = name,
                    TypeValue = typeValue,
                    IsInputParam = isInputParam,
                };
                _dbCtx.Conf_TypeParam.Add(result);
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
        /// Создание параметра в разделе
        /// </summary>
        /// <param name="typeParamId">id раздела TypeParam</param>
        /// <param name="value">Значение</param>
        [HttpPost("param")]
        public async Task<IActionResult?> AddParam(Guid typeParamId, string value = "Тип")
        {
            try
            {
                var TypeParam = await _dbCtx.Conf_TypeParam.FirstOrDefaultAsync(e => e.Id == typeParamId);
                var result = new Conf_Dir_Param()
                {
                    Value = value,
                    TypeParam = TypeParam,
                    Rule = new Conf_Dir_Rule()
                };
                _dbCtx.Conf_Param.Add(result);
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
        /// Добавление правила существующему параметру
        /// </summary>
        /// <param name="selectParamId">Кому добавлемем</param>
        /// <param name="parentParamId">Родительский элемент (правило)</param>
        [HttpPost("rule-to-param")]
        public async Task<IActionResult?> AddRuleAndConditonToParam([FromQuery] Guid selectParamId, [FromQuery] Guid parentParamId)
        {
            try
            {
                var SelectParam = await _dbCtx.Conf_Param
                    .Include(e => e.Rule)
                    .FirstOrDefaultAsync(e => e.Id == selectParamId);
                var ParentParam = await _dbCtx.Conf_Param.FirstOrDefaultAsync(e => e.Id == parentParamId);

                var ruleCondition = new Conf_Dir_RuleCondition()
                {
                    Rule = SelectParam.Rule,
                    ParentParam = ParentParam,
                };
                //result.RuleConditions.Append(ruleCondition);
                _dbCtx.Conf_RuleCondition.Add(ruleCondition);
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
        /// Создание списка параметров с одинаковым правилом
        /// </summary>
        /// <param name="typeParamId">id раздела TypeParam</param>
        /// <param name="parentParamId">Родительский элемент (правило)</param>
        /// <param name="value">Значение, можно передать сразу несколько через ';'</param>
        [HttpPost("param-rule")]
        public async Task<IActionResult?> AddParamsAndRule([FromQuery] Guid typeParamId, [FromQuery] Guid? parentParamId, [FromBody] string value = "Тип")
        {
            try
            {
                var TypeParam = await _dbCtx.Conf_TypeParam.FirstOrDefaultAsync(e => e.Id == typeParamId);
                var list1 = value.Split(";");
                foreach (var item in list1)
                {
                    var SelectParam = new Conf_Dir_Param()
                    {
                        Value = item.Trim(),
                        TypeParam = TypeParam,
                        Rule = new Conf_Dir_Rule()
                    };
                    var ParentParam = await _dbCtx.Conf_Param.FirstOrDefaultAsync(e => e.Id == parentParamId);
                    if (ParentParam != null)
                    {
                        var ruleCondition = new Conf_Dir_RuleCondition()
                        {
                            Rule = SelectParam.Rule,
                            ParentParam = ParentParam,
                        };
                        _dbCtx.Conf_RuleCondition.Add(ruleCondition);
                    }

                    _dbCtx.Conf_Param.Add(SelectParam);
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
        /// Получение всей таблицы пораметров с правилами
        /// </summary>
        /// <returns></returns>
        [HttpGet("all")]
        public async Task<IActionResult?> All()
        {
            var allParams = await _dbCtx.Conf_TypeParam
                //.Include(x => x.Params)?
                //    .ThenInclude(x => x.Rule)?
                //        .ThenInclude(x => x.RuleConditions)?
                .ToArrayAsync();
            //foreach (var item in allParams)
            //{
            //    foreach (var el in item.Params)
            //    {
            //        el.RuleConditions = null;
            //    }
            //}
            return Ok(allParams);
        }

        /// <summary>
        /// Выдает объект с узкими разделами
        /// { Params , RuleCondition, Rule, }
        /// </summary>
        /// <returns></returns>
        [HttpGet("params")]
        public async Task<IActionResult?> ParamsAP()
        {
            //var allParams = await _dbCtx.Conf_Param?
            //    .Include(x => x.Rule)?
            //    .ToArrayAsync();
            return Ok(new
            {
                Params = await _dbCtx.Conf_Param.AsNoTracking().ToArrayAsync(),
                RuleCondition = await _dbCtx.Conf_RuleCondition.AsNoTracking()
                .Include(e => e.ParentParam).AsNoTracking()
                .ToArrayAsync(),
                Rule = await _dbCtx.Conf_Rule.AsNoTracking()
                .Include(e => e.RuleConditions).AsNoTracking()
                .ToArrayAsync(),
            });

            //return Ok(allParams);
        }

        [HttpGet("full-row")]
        public async Task<IActionResult?> ParamsAndRu()
        {
            var allParams = await _dbCtx.Conf_Param?
                .Include(x => x.RuleConditions)?
                .ToArrayAsync();

            return Ok(allParams);
        }

        [HttpPost("dir-rule")]
        public async Task<IActionResult?> AddRulesDir([FromBody] List<Conf_Dir_Rule> relus)
        {
            try
            {
                foreach (var rule in relus)
                {
                    var param = await _dbCtx.Conf_Param.FirstOrDefaultAsync(e => e.Id == rule.SelectParamFK);
                    if (param != null)
                    {
                        param.Rule = rule;
                    }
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

        [HttpDelete("param")]
        public async Task<IActionResult?> RemoveParam(Guid paramId)
        {
            try
            {
                var paramToBD = _dbCtx.Conf_Param
                .Include(x => x.RuleConditions)
                .Include(x => x.Rule)
                    .ThenInclude(e => e.RuleConditions)
                .AsNoTracking()
                .FirstOrDefault(e => e.Id == paramId);
                Conf_Dir_Param param = new() { Id = paramId };
                foreach (var item in paramToBD.RuleConditions)
                {
                    Conf_Dir_RuleCondition el = new() { Id = item.Id };
                    _dbCtx.Conf_RuleCondition.Attach(el);
                    _dbCtx.Conf_RuleCondition.Remove(el);
                }
                foreach (var item in paramToBD.Rule.RuleConditions)
                {
                    Conf_Dir_RuleCondition el = new() { Id = item.Id };
                    _dbCtx.Conf_RuleCondition.Attach(el);
                    _dbCtx.Conf_RuleCondition.Remove(el);
                }
                await _dbCtx.SaveChangesAsync();
                Conf_Dir_Rule rule = new() { Id = paramToBD.Rule.Id };
                _dbCtx.Conf_Rule.Attach(rule);
                _dbCtx.Conf_Rule.Remove(rule);
                await _dbCtx.SaveChangesAsync();

                _dbCtx.Conf_Param.Attach(param);
                _dbCtx.Conf_Param.Remove(param);

                await _dbCtx.SaveChangesAsync();

                return Ok(new
                {
                    massege = "Успешно",
                    element = paramId
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex);
                throw;
            }
        }
            

    }
}

#region EF Transaction

//блок кода для отключения инкрементации id
//using (var tran = await _dbCtx.Database.BeginTransactionAsync())
//{
//    await _dbCtx.Database.ExecuteSqlRawAsync($"SET IDENTITY_INSERT configurator.Conf_Dir_TypeParam ON");
//    await _dbCtx.SaveChangesAsync();
//    await _dbCtx.Database.ExecuteSqlRawAsync($"SET IDENTITY_INSERT configurator.Conf_Dir_TypeParam OFF");
//    tran.Commit();
//    return Ok();
//}

#endregion EF Transaction