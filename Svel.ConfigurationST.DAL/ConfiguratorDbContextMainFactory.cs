using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace Svel.ConfigurationST.DAL
{
    public class ConfiguratorDbContextMainFactory : IDesignTimeDbContextFactory<ConfiguratorDbContextMain>
    {
        private static string _env = "Local";
        public static string DefaultSettingsDir = Path.Combine(AppContext.BaseDirectory, "Settings");

        #region UTILS

        private static string GetEnvironment(string[] args)
        {
            string env = string.Empty;
            for (int i = 0; i < args.Length; i++)
            {
                if (args[i] == "env")
                {
                    env = args[i + 1];
                }
            }

            if (string.IsNullOrEmpty(env))
            {
                throw new NotSupportedException("Значение переменной окружения должно быть передано в аргументах команд dotnet ef при выполнении миграций");
            }

            return env;
        }

        private static IConfiguration InitCtxMigtrationConfig(string[] settingsFilesNames)
        {
            if (!Directory.Exists(DefaultSettingsDir))
            {
                throw new DirectoryNotFoundException(DefaultSettingsDir);
            }
            ConfigurationBuilder builder = new();
            builder.SetBasePath(DefaultSettingsDir);
            foreach (var file in settingsFilesNames)
            {
                builder.AddJsonFile(file, false);
            }
            IConfiguration config = builder.Build();
            return config;
        }

        #endregion UTILS

        public ConfiguratorDbContextMain CreateDbContext(string[] args)
        {
            _env = GetEnvironment(args);
            var config = InitCtxMigtrationConfig([$"settings.{_env}.json"]);
            var optionsBuilder = new DbContextOptionsBuilder<ConfiguratorDbContextMain>();
            optionsBuilder.UseSqlServer(config.GetConnectionString("ProTransDb"), options =>
            {
                options.CommandTimeout((int)TimeSpan.FromMinutes(1).TotalSeconds);
                options.MigrationsAssembly(ConfiguratorDbContextMain.MIGR_ASSEMBLY);
                options.MigrationsHistoryTable(ConfiguratorDbContextMain.MIGR_TBL, ConfiguratorDbContextMain.DB_SCHEME);
            });
            return new ConfiguratorDbContextMain(optionsBuilder.Options);
        }
    }
}