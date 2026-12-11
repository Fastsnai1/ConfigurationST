using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;
using Svel.ConfigurationST.Entities.Identity;
using System.Net.Mime;

namespace Svel.ConfigurationST.MainWebUiApp.Controllers.Api
{
    /// <summary>
    /// Справочники пользователей и ролей (замена внешнего users-and-roles).
    /// </summary>
    [ApiController]
    [Authorize]
    [Produces(MediaTypeNames.Application.Json)]
    [Route("api/users-and-roles")]
    public class UsersAndRolesApiController : ControllerBase
    {
        private readonly ConfiguratorDbContextMain _dbCtx;

        public UsersAndRolesApiController(ConfiguratorDbContextMain dbCtx)
        {
            _dbCtx = dbCtx;
        }

        /// <summary>Все пользователи</summary>
        [HttpGet("system-users")]
        public async Task<IActionResult> SystemUsers()
        {
            var users = await _dbCtx.AppUsers
                .OrderBy(u => u.UserName)
                .Select(u => new { id = u.Id, userName = u.UserName, displayName = u.DisplayName })
                .ToListAsync();
            return Ok(users);
        }

        /// <summary>Все роли</summary>
        [HttpGet("system-roles")]
        public async Task<IActionResult> SystemRoles()
        {
            var roles = await _dbCtx.AppRoles
                .OrderBy(r => r.Name)
                .Select(r => new { id = r.Id, name = r.Name })
                .ToListAsync();
            return Ok(roles);
        }

        /// <summary>Пользователи с указанной ролью</summary>
        [HttpGet("system-users-in-role")]
        public async Task<IActionResult> SystemUsersInRole([FromQuery] string role)
        {
            var users = await _dbCtx.AppUserRoles
                .Where(ur => ur.Role.Name == role)
                .Select(ur => new { id = ur.User.Id, userName = ur.User.UserName, displayName = ur.User.DisplayName })
                .ToListAsync();
            return Ok(users);
        }

        /// <summary>Роли пользователя (массив названий)</summary>
        [HttpGet("system-role-in-user")]
        public async Task<IActionResult> SystemRoleInUser([FromQuery] Guid userId)
        {
            var roles = await _dbCtx.AppUserRoles
                .Where(ur => ur.UserId == userId)
                .Select(ur => ur.Role.Name)
                .ToListAsync();
            return Ok(roles);
        }

        /// <summary>Назначить роль пользователю</summary>
        [HttpPost("asign-role")]
        public async Task<IActionResult> AsignRole([FromQuery] Guid userId, [FromQuery] string roleToAsign)
        {
            var role = await _dbCtx.AppRoles.FirstOrDefaultAsync(r => r.Name == roleToAsign);
            if (role == null) return NotFound($"Роль '{roleToAsign}' не найдена");

            var exists = await _dbCtx.AppUserRoles
                .AnyAsync(ur => ur.UserId == userId && ur.RoleId == role.Id);
            if (!exists)
            {
                _dbCtx.AppUserRoles.Add(new AppUserRole { UserId = userId, RoleId = role.Id });
                await _dbCtx.SaveChangesAsync();
            }
            return Ok(new { massege = $"Роль '{roleToAsign}' назначена" });
        }

        /// <summary>Снять роль с пользователя</summary>
        [HttpDelete("remove-role")]
        public async Task<IActionResult> RemoveRole([FromQuery] Guid userId, [FromQuery] string roleToAsign)
        {
            var role = await _dbCtx.AppRoles.FirstOrDefaultAsync(r => r.Name == roleToAsign);
            if (role != null)
            {
                var link = await _dbCtx.AppUserRoles
                    .FirstOrDefaultAsync(ur => ur.UserId == userId && ur.RoleId == role.Id);
                if (link != null)
                {
                    _dbCtx.AppUserRoles.Remove(link);
                    await _dbCtx.SaveChangesAsync();
                }
            }
            return Ok($"Роль '{roleToAsign}' снята");
        }
    }
}
