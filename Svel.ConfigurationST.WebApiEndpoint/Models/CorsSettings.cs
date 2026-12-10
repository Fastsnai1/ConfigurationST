namespace Svel.ConfigurationST.WebApiEndpoint.Models
{
    public class CorsSettings
    {
        /// <summary>
        /// Имя общей политики CORS, которую можно будет применять к контроллерам, для которых нужно настроить кросс-доменные запросы
        /// </summary>
        public string PolicyName { get; set; } = null!;

        /// <summary>
        /// Список разрешенных адресов ресурсов, которым доступны запросы к API и контроллерам, защищенным соответствующей политикой
        /// </summary>
        public string[] AllowedOrigins { get; set; } = [];
    }
}