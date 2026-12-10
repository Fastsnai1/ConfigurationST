using Svel.ConfigurationST.WebApiEndpoint.Models;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class AppBuild_CorsHelpers
    {
        public static WebApplicationBuilder SetupCors(this WebApplicationBuilder builder, Func<CorsSettings>? corsSettingsFunc = null)
        {
            //!? регистрация политики CORS
            //!? добавляем сервисы CORS и регистрируем соотв. политику, для требуемых origins
            if (corsSettingsFunc != null)
            {
                var corsSettings = corsSettingsFunc();
                builder.Services.AddCors(options =>
                {
                    options.AddPolicy(corsSettings.PolicyName, builder =>
                    {
                        builder
                        .WithOrigins(corsSettings.AllowedOrigins)
                        .AllowAnyHeader()
                        .AllowAnyMethod()
                        .AllowCredentials();
                    });
                });
            }

            return builder;
        }
    }
}