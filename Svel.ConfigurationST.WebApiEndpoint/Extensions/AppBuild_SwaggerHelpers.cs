using Svel.ConfigurationST.WebApiEndpoint.Models;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class AppBuild_SwaggerHelpers
    {
        public static WebApplicationBuilder SetupSwagger(this WebApplicationBuilder builder, Func<SwaggerSettings>? settingsFunc = null)
        {
            if (settingsFunc != null)
            {
                var settings = settingsFunc();

                builder.Services.AddEndpointsApiExplorer();
                builder.Services.AddSwaggerGen(options =>
                {
                    if (settings.SupportNonNullableReferenceTypes) options.SupportNonNullableReferenceTypes();
                    if (settings.IncludeXmlComments)
                    {
                        //!? вызов ниже добавляет в UI Swagger документацию XML из библиотек подключенных к веб приложению, и из самого приложения
                        Directory.GetFiles(AppContext.BaseDirectory, "*.xml", SearchOption.TopDirectoryOnly).ToList().ForEach(xmlFile =>
                        {
                            options.IncludeXmlComments(xmlFile);
                        });
                    }
                });

                builder.Services.AddOutputCache(options =>
                {
                    options.AddBasePolicy(policy => policy.Expire(TimeSpan.FromHours(24)));
                });

                builder.Services.AddOpenApi(settings.DocumentName, options =>
                {
                    options.AddDocumentTransformer((document, context, cancellationToken) =>
                    {
                        document.Info = settings.ApiInfo;
                        return Task.CompletedTask;
                    });
                });
            }

            return builder;
        }
    }
}