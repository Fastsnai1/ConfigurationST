using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class ConfiguratorAppBuilder
    {
        public static WebApplicationBuilder AddConfiguratorCore(this WebApplicationBuilder builder)
        {
            var connectionString = builder.Configuration.GetConnectionString("ConfiguratorDb")
                ?? throw new NotSupportedException("В конфигурации приложения не найдена строка подключения ConfiguratorDb");

            builder.Services.AddDbContext<ConfiguratorDbContextMain>(optionsBuilder =>
            {
                optionsBuilder.UseSqlite(DbPathResolver.Resolve(connectionString));
            });

            return builder;
        }
    }
}
