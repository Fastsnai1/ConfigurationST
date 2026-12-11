using System;
using System.Collections.Generic;

namespace Svel.ConfigurationST.Entities.Identity
{
    /// <summary>Пользователь системы (для cookie-аутентификации)</summary>
    public class AppUser
    {
        public Guid Id { get; set; }

        /// <summary>Логин</summary>
        public string UserName { get; set; } = null!;

        /// <summary>Отображаемое имя</summary>
        public string DisplayName { get; set; } = null!;

        /// <summary>PBKDF2-хэш пароля (формат: pbkdf2&lt;salt&gt;&lt;hash&gt;)</summary>
        public string PasswordHash { get; set; } = null!;

        public ICollection<AppUserRole> UserRoles { get; set; } = new List<AppUserRole>();
    }

    /// <summary>Роль пользователя</summary>
    public class AppRole
    {
        public Guid Id { get; set; }

        /// <summary>Название роли (Администратор, Исполнитель, ...)</summary>
        public string Name { get; set; } = null!;

        public ICollection<AppUserRole> UserRoles { get; set; } = new List<AppUserRole>();
    }

    /// <summary>Связь пользователь-роль</summary>
    public class AppUserRole
    {
        public Guid UserId { get; set; }
        public AppUser User { get; set; } = null!;

        public Guid RoleId { get; set; }
        public AppRole Role { get; set; } = null!;
    }
}
