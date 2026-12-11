using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;
using System.Net.Mime;
using System.Security.Claims;

namespace Svel.ConfigurationST.MainWebUiApp.Controllers.Api
{
    /// <summary>
    /// Текущий аутентифицированный пользователь (замена внешнего identity-ntlm).
    /// </summary>
    [ApiController]
    [Authorize]
    [Produces(MediaTypeNames.Application.Json)]
    [Route("api/identity")]
    public class IdentityApiController : ControllerBase
    {
        private readonly ConfiguratorDbContextMain _dbCtx;

        public IdentityApiController(ConfiguratorDbContextMain dbCtx)
        {
            _dbCtx = dbCtx;
        }

        /// <summary>Текущий пользователь с ролями (формат ожидает identity.service.js)</summary>
        [HttpGet("user-sign-in")]
        public async Task<IActionResult> UserSignIn()
        {
            var idValue = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!Guid.TryParse(idValue, out var userId))
                return Unauthorized();

            var roles = await _dbCtx.AppUserRoles
                .Where(ur => ur.UserId == userId)
                .Select(ur => ur.Role.Name)
                .ToListAsync();

            return Ok(new
            {
                id = userId,
                userName = User.FindFirstValue(ClaimTypes.Name),
                userRoles = roles,
            });
        }
    }
}
