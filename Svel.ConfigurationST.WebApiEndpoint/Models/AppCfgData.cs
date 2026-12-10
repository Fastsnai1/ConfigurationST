namespace Svel.ConfigurationST.WebApiEndpoint.Models
{
    public record AppCfgData
    {
        public string? CfgBasePath { get; set; }
        public (string cfgFileName, bool optional)[]? CfgFiles { get; set; }
    }
}