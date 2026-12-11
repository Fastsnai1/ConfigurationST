using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;
using System.Net.Mime;

namespace Svel.ConfigurationST.WebApiEndpoint.Controllers.Configurator
{
    /// <summary>
    /// Локальное «хранилище обозначений»: замена внешнего xml-storage
    /// (spp-intgr-api) для проверки ЗИП/материалов по маске обозначения.
    /// </summary>
    [ApiController]
    [Produces(MediaTypeNames.Application.Json)]
    [Route("configurator-api/v1/storage")]
    public class ConfiguratorStorageApiController : ControllerBase
    {
        private readonly ConfiguratorDbContextMain _dbCtx;

        public ConfiguratorStorageApiController(ConfiguratorDbContextMain dbCtx)
        {
            _dbCtx = dbCtx;
        }

        /// <summary>
        /// Поиск обозначений по маске: возвращает элементы OptionZip и ZipMaterial,
        /// в формате, ожидаемом фронтендом ({designation, arT_ID, name, measurementUnit}).
        /// </summary>
        [HttpGet("items-by-designation-mask")]
        public async Task<IActionResult> ItemsByDesignationMask(string designationPart)
        {
            if (string.IsNullOrWhiteSpace(designationPart))
                return Ok(Array.Empty<object>());

            var zips = await _dbCtx.OptionZip
                .Where(z => z.Designation.Contains(designationPart))
                .Select(z => new
                {
                    designation = z.Designation,
                    arT_ID = z.ArtId,
                    name = z.Name,
                    measurementUnit = z.MeasurementUnit,
                })
                .Take(200)
                .ToListAsync();

            var materials = await _dbCtx.ZipMaterial
                .Where(m => m.Designation.Contains(designationPart))
                .Select(m => new
                {
                    designation = m.Designation,
                    arT_ID = 0,
                    name = m.Name,
                    measurementUnit = m.MeasurementUnit,
                })
                .Take(200)
                .ToListAsync();

            var result = zips.Cast<object>().Concat(materials.Cast<object>()).ToList();
            return Ok(result);
        }
    }
}
