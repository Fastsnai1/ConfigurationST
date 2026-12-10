using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class ConfiguratorAppBuilder
    {
        public static WebApplicationBuilder AddConfiguratorCore(this WebApplicationBuilder builder)
        {
            builder.Services.AddDbContext<ConfiguratorDbContextMain>(optionsBuilder =>
            {
                optionsBuilder.UseSqlServer(builder.Configuration.GetConnectionString("ProTransDb"), sqlServerOptions =>
                {
                    sqlServerOptions.MigrationsAssembly(ConfiguratorDbContextMain.MIGR_ASSEMBLY);
                    sqlServerOptions.MigrationsHistoryTable(ConfiguratorDbContextMain.MIGR_TBL, ConfiguratorDbContextMain.DB_SCHEME);
                });
            });

            builder.Services.AddDbContext<ViewCTInMamoryContext>(options =>
                options.UseInMemoryDatabase("View_CT"));

            return builder;
        }
    }
}
