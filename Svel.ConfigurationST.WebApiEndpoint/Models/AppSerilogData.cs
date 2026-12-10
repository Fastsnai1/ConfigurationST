namespace Svel.ConfigurationST.WebApiEndpoint.Models
{
    public record AppSerilogData
    {
        public string OutputTemplate { get; set; } = "[{Timestamp:yyyy-MM-dd HH:mm:ss.fff} {Level:u3}] {SourceContext}:{Method}  {Message}{NewLine}  {Properties}{Exception}{NewLine}";
        public bool WriteToFile { get; set; } = true;
        public string LogFilePath { get; set; } = "logs/app_log.log";

        /// <summary>
        /// Для приложений API это как правило не нужно, но может быть полезно в selfhosted kestrel режиме
        /// </summary>
        public bool WriteToConsole { get; set; } = false;
    }
}