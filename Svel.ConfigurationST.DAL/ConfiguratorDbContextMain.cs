using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Svel.ConfigurationST.DAL
{
    public partial class ConfiguratorDbContextMain : DbContext
    {
        public const string DB_SCHEME = "configurator";
        public const string MIGR_ASSEMBLY = "Svel.ConfigurationST.DAL";
        public const string MIGR_TBL = "__Migrations";

        public ConfiguratorDbContextMain(DbContextOptions<ConfiguratorDbContextMain> options) : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.HasDefaultSchema(DB_SCHEME);

            ConfigureConfiguratorDbStructure(modelBuilder);
            ConfigureOptionsConstructorDbStructure(modelBuilder);
        }

        public async Task<int> SaveChangesAsync() => await base.SaveChangesAsync();

        #region EF MIGRATIONS SETUP AND COMMANDS

        //!? команда для установки утилиты EF, если не установлена на ПК
        //!? dotnet tool install --global dotnet-ef

        //!? имя переменной окружения
        //!? $env:ASPNETCORE_ENVIRONMENT="Development"
        //!? $env:ASPNETCORE_ENVIRONMENT="Production"
        //!? $env:ASPNETCORE_ENVIRONMENT="Local"
        //!? путь к запускаемому проекту
        //!? $project="../Svel.ConfigurationST.DAL"
        //!? каталог с файлами миграций(в библиотеке DAL)
        //!? $migration_dir="Migrations/Сonfigurator/"
        //!? имя контекста
        //!? $ctx="ConfiguratorDbContextMain"
        //!? === COMMANDS ===
        //!? dotnet ef migrations add "Initial" -o $migration_dir -c $ctx -p $project -- env "Local"
        //!? dotnet ef migrations remove -c $ctx -p $project -- env "Local"
        //!? dotnet ef database update -p $project -c $ctx -- env "Local"
        //!? dotnet ef database update "имя миграции без цифр" -p $project -c $ctx -- env "Local"


        #endregion EF MIGRATIONS SETUP AND COMMANDS
    }
}