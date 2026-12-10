using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class AppBuild_ControllersHelpers
    {
        public static WebApplicationBuilder SetupControllers(this WebApplicationBuilder builder, Action<IServiceCollection>? servicesAction = null)
        {
            builder.Services.AddControllers(setup =>
            {
                setup.SuppressImplicitRequiredAttributeForNonNullableReferenceTypes = true;
            }).AddNewtonsoftJson(options =>
            {
                options.SerializerSettings.MaxDepth = 12800;
                options.SerializerSettings.NullValueHandling = NullValueHandling.Include;
                options.SerializerSettings.PreserveReferencesHandling = PreserveReferencesHandling.Objects;
                options.SerializerSettings.ReferenceLoopHandling = ReferenceLoopHandling.Ignore;
                options.SerializerSettings.ContractResolver = new CamelCasePropertyNamesContractResolver
                {
                    NamingStrategy = new CamelCaseNamingStrategy
                    {
                        ProcessDictionaryKeys = false
                    }
                };
            });

            if (servicesAction != null) servicesAction(builder.Services);

            return builder;
        }
    }
}