using Microsoft.OpenApi;

namespace Svel.ConfigurationST.WebApiEndpoint.Models
{
    public class SwaggerSettings
    {
        public bool SupportNonNullableReferenceTypes { get; set; }
        public bool IncludeXmlComments { get; set; }
        public string DocumentName { get; set; } = null!;
        public OpenApiInfo ApiInfo { get; set; } = null!;
    }
}