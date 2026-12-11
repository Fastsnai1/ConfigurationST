using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;
using System.Net.Mime;

namespace Svel.ConfigurationST.WebApiEndpoint.Controllers.Configurator
{
    /// <summary>
    /// Локальный прайс-лист: замена внешних сервисов IntegrationCalc и old-price.
    /// </summary>
    [ApiController]
    [Produces(MediaTypeNames.Application.Json)]
    [Route("configurator-api/v1/prices")]
    public class ConfiguratorPricesApiController : ControllerBase
    {
        private readonly ConfiguratorDbContextMain _dbCtx;

        public ConfiguratorPricesApiController(ConfiguratorDbContextMain dbCtx)
        {
            _dbCtx = dbCtx;
        }

        /// <summary>Цена по обозначению (формат IntegrationCalc: {ofkPrice} | 404)</summary>
        [HttpGet("manufactured-prices")]
        public async Task<IActionResult> ManufacturedPrice(string designation)
        {
            if (string.IsNullOrWhiteSpace(designation)) return NotFound();
            var price = await _dbCtx.PriceList
                .FirstOrDefaultAsync(p => p.Designation == designation);
            if (price == null) return NotFound();
            return Ok(new { ofkPrice = price.Price });
        }

        /// <summary>
        /// Цена по обозначению (формат old-price get-price-by-designation).
        /// Всегда 200: фронт получает 0, если обозначения нет в прайсе, — без исключений.
        /// </summary>
        [HttpGet("get-price-by-designation")]
        public async Task<IActionResult> GetPriceByDesignation(string designation, string? package = null)
        {
            return Ok(await FindPriceAsync(designation));
        }

        /// <summary>
        /// Цена по параметрам (формат old-price get-price-by-params).
        /// Из query берётся только designation — остальные параметры демо не использует.
        /// </summary>
        [HttpGet("get-price-by-params")]
        public async Task<IActionResult> GetPriceByParams(string? designation)
        {
            return Ok(await FindPriceAsync(designation));
        }

        /// <summary>
        /// Заглушка создания задачи на расценку (замена IntegrationCalc tasks/create-pro-trans).
        /// </summary>
        [HttpPost("tasks/create-pro-trans")]
        public IActionResult CreateProTransTask()
        {
            return Ok(new { massege = "Задача на расценку создана (демо-режим)" });
        }

        private async Task<double> FindPriceAsync(string? designation)
        {
            if (string.IsNullOrWhiteSpace(designation)) return 0;
            var price = await _dbCtx.PriceList
                .FirstOrDefaultAsync(p => p.Designation == designation);
            return price?.Price ?? 0;
        }
    }
}
