using Svel.ConfigurationST.WebApiEndpoint.ExceptionsHttpHandling;
using Svel.ConfigurationST.WebApiEndpoint.Models;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class AppBuild_PipelineHelpers
    {
        public static void SetupPipelineDefaults(this WebApplication app, SwaggerSettings swaggerSettings, string? corsPolicyName = null)
        {
            //!? порядок вызовов ниже строгий, менять его не следует, чтобы политика CORS отрабатывала корректно
            app.UseRouting();
            if (corsPolicyName != null) app.UseCors(corsPolicyName);

            app.MapOpenApi();
            app.UseSwagger();
            app.UseSwaggerUI();
            app.UseAuthorization();
            app.UseMiddleware<GlobalExceptionHandlingMiddleware>();
            app.MapControllers();
        }
    }
}