using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.Entities.Identity;

namespace Svel.ConfigurationST.DAL
{
    /// <summary>
    /// Инициализация БД при первом запуске: применение миграций
    /// и заполнение демо-пользователей/ролей (если таблицы пусты).
    /// </summary>
    public static class DbInitializer
    {
        /// <summary>Демо-учётные записи для защиты проекта (см. README)</summary>
        public static readonly (string UserName, string DisplayName, string Password, string[] Roles)[] SeedUsers =
        [
            ("admin", "Администратор системы", "admin123", ["Администратор"]),
            ("executor", "Исполнитель", "executor123", ["Исполнитель"]),
            ("reviewer", "Проверяющий", "reviewer123", ["Проверяющий"]),
            ("distributor", "Распределитель", "distributor123", ["Распределитель"]),
        ];

        private static readonly string[] AllRoles =
        [
            "Администратор",
            "Исполнитель",
            "Проверяющий",
            "Распределитель",
            "Руководитель группы расчетов",
            "Начальник КО СТ и ТМГ",
        ];

        public static async Task InitializeAsync(ConfiguratorDbContextMain db)
        {
            await db.Database.MigrateAsync();

            if (await db.AppRoles.AnyAsync()) return;

            var roles = AllRoles
                .Select(name => new AppRole { Id = Guid.NewGuid(), Name = name })
                .ToList();
            db.AppRoles.AddRange(roles);

            foreach (var (userName, displayName, password, userRoles) in SeedUsers)
            {
                var user = new AppUser
                {
                    Id = Guid.NewGuid(),
                    UserName = userName,
                    DisplayName = displayName,
                    PasswordHash = PasswordHasher.Hash(password),
                };
                foreach (var roleName in userRoles)
                {
                    var role = roles.First(r => r.Name == roleName);
                    user.UserRoles.Add(new AppUserRole { UserId = user.Id, RoleId = role.Id });
                }
                db.AppUsers.Add(user);
            }

            await db.SaveChangesAsync();
        }
    }
}
