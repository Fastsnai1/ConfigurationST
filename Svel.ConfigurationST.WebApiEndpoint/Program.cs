using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL;
using Svel.ConfigurationST.WebApiEndpoint.Extensions;
using Svel.ConfigurationST.WebApiEndpoint.Models;

namespace Svel.ConfigurationST.WebApiEndpoint
{
    public class Program
    {
        private static string _corsPolicyName = "ConfigurationSTCors";

        private static SwaggerSettings _swaggerSettings = new()
        {
            SupportNonNullableReferenceTypes = true,
            IncludeXmlComments = true,
            DocumentName = "v1",
            ApiInfo = new()
            {
                Title = "API Configurator",
                Version = "v1",
                Description = "---"
            }
        };

        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            builder.SetupConfig(cfgSetup =>
            {
                cfgSetup.CfgBasePath = Path.Combine(AppContext.BaseDirectory, "Settings");
                cfgSetup.CfgFiles = [
                    ("settings.json", false),
                    ($"settings.{builder.Environment.EnvironmentName}.json", false),
                    ];
            })
            .SetupSerilogDefaults()
            .SetupCors(() =>
            {
                var corsConfig = builder.Configuration.GetSection("CORS").Get<CorsSettings>()
                    ?? throw new NotSupportedException("В кофигурации приложения не найдены настроки CORS");
                _corsPolicyName = corsConfig.PolicyName;
                return corsConfig;
            })
            .AddConfiguratorCore()
            .SetupControllers()
            .SetupSwagger(() => { return _swaggerSettings; });

            var app = builder.Build();

            app.SetupPipelineDefaults(_swaggerSettings, _corsPolicyName);

            // TEMP: автоматическое применение миграций в dev-окружении, удалить после стабилизации
            if (app.Environment.IsDevelopment())
            {
                using var scope = app.Services.CreateScope();
                var db = scope.ServiceProvider.GetRequiredService<ConfiguratorDbContextMain>();
                await db.Database.MigrateAsync();
            }

            app.Run();
        }
    }
}
