using Microsoft.AspNetCore.Authentication.Negotiate;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using Svel.ConfigurationST.MainWebUiApp.ExceptionsHttpHandling;
using Svel.ConfigurationST.MainWebUiApp.Settings;

namespace Svel.ConfigurationST.MainWebUiApp
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            builder.Configuration.SetBasePath(Path.Combine(AppContext.BaseDirectory, "Settings"));
            builder.Configuration.AddJsonFile($"settings.{builder.Environment.EnvironmentName}.json", false);
            builder.Services.Configure<ProTransApiResources>(builder.Configuration.GetSection(nameof(ProTransApiResources)));
            builder.Services.Configure<ConfiguratorApiResources>(builder.Configuration.GetSection(nameof(ConfiguratorApiResources)));

            builder.Services.AddAuthentication(NegotiateDefaults.AuthenticationScheme)
                .AddNegotiate();

            builder.Services.AddAuthorization(options =>
            {
                options.FallbackPolicy = options.DefaultPolicy;
            });

            builder.Services.AddControllersWithViews().AddNewtonsoftJson(options =>
            {
                //! ряд настроек для встроенного серализатора Newtonsoft Json
                //? эти настройки крайне критичны для объектов большой вложённости
                //? менять с осторожностью, влияют на все клиенты взаимодействующие с API
                //? Могут крайне негативно повлиять на производительность, в частности на время сериализации/десериализации объектов
                options.SerializerSettings.NullValueHandling = NullValueHandling.Include;
                options.SerializerSettings.PreserveReferencesHandling = PreserveReferencesHandling.Objects;
                options.SerializerSettings.ReferenceLoopHandling = ReferenceLoopHandling.Serialize;
                options.SerializerSettings.ContractResolver = new CamelCasePropertyNamesContractResolver()
                {
                    NamingStrategy = new CamelCaseNamingStrategy()
                    {
                        ProcessDictionaryKeys = false,
                    }
                };
            });

            var app = builder.Build();

            if (!app.Environment.IsDevelopment()) app.UseExceptionHandler("/Home/Error");

            app.UseStaticFiles(new StaticFileOptions
            {
                OnPrepareResponse = ctx =>
                {
                    // Headers to prevent caching of static files (JS modules)
                    ctx.Context.Response.Headers.CacheControl = "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0";
                    ctx.Context.Response.Headers.Pragma = "no-cache";
                    ctx.Context.Response.Headers.Expires = "-1";
                }
            });

            app.UseRouting();

            app.UseAuthentication();
            app.UseAuthorization();

            app.MapControllerRoute(
                name: "default",
                pattern: "{controller=Home}/{action=Index}/{id?}");

            app.UseMiddleware<GlobalExceptionHandlingMiddleware>();

            app.Run();
        }
    }
}
