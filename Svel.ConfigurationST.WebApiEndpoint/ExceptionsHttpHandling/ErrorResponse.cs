namespace Svel.ConfigurationST.WebApiEndpoint.ExceptionsHttpHandling
{
    /// <summary>
    /// Объект ошибки стандартный для всех WEB API решения
    /// </summary>
    public class ErrorResponse
    {
        /// <summary>
        ///
        /// </summary>
#pragma warning disable CS8618 // Поле, не допускающее значения NULL, должно содержать значение, отличное от NULL, при выходе из конструктора. Возможно, стоит объявить поле как допускающее значения NULL.

        public ErrorResponse()
        {
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="errorData"></param>
        public ErrorResponse(IEnumerable<ErrorData> errorData)
        {
            AdditionalErrorData = errorData.ToList();
        }

#pragma warning restore CS8618 // Поле, не допускающее значения NULL, должно содержать значение, отличное от NULL, при выходе из конструктора. Возможно, стоит объявить поле как допускающее значения NULL.

        /// <summary>
        /// Основной конструктор
        /// </summary>
        /// <param name="errorMessage"></param>
        public ErrorResponse(string errorMessage)
        {
            ErrorMessage = errorMessage;
        }

        /// <summary>
        /// Исполнитель с доп. данными по ошибке
        /// </summary>
        /// <param name="errorMessage"></param>
        /// <param name="errorData"></param>
        public ErrorResponse(string errorMessage, IEnumerable<ErrorData> errorData)
        {
            ErrorMessage = errorMessage;
            AdditionalErrorData = errorData.ToList();
        }

        /// <summary>
        /// Основное сообщение об ошибке
        /// </summary>
        public string ErrorMessage { get; set; }

        /// <summary>
        /// Дополнительная информация об ошибке
        /// </summary>
        public List<ErrorData>? AdditionalErrorData { get; set; }
    }
}