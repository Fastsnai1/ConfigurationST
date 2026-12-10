namespace Svel.ConfigurationST.WebApiEndpoint.ExceptionsHttpHandling
{
    /// <summary>
    /// Расширенные данные об ошибке.
    /// Могут добавляться к ответу от WEB API при необходимости.
    /// Например если хотим отправить клиенту дополнительную информацию.
    /// Я часто использую чтобы отправить stack trace, и посмотреть его по быстрому на клиенте.
    /// </summary>
    public class ErrorData
    {
        /// <summary>
        /// Основной конструктор
        /// </summary>
        /// <param name="errorCode"></param>
        /// <param name="message"></param>
        public ErrorData(string errorCode, string message)
        {
            ErrorCode = errorCode;
            Message = message;
        }

        /// <summary>
        /// Произвольный код ошибки.
        /// Программист для себя может создать краткий код описывающий по его мнению дополнительно
        /// прикрепленную информацию. Пример PARAM_X123_NOT_VALID, UNH_ERR, STK_TRC, etc,
        /// </summary>
        public string ErrorCode { get; set; }

        /// <summary>
        /// Расширенное сообщение в привязке к коду.
        /// </summary>
        public string Message { get; set; }
    }
}