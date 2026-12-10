using Newtonsoft.Json;
using System.Net;

namespace Svel.ConfigurationST.WebApiEndpoint.ExceptionsHttpHandling
{
    /// <summary></summary>
    public class GlobalExceptionHandlingMiddleware
    {
        private readonly RequestDelegate _next;

        /// <summary></summary>
        public GlobalExceptionHandlingMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        /// <summary></summary>
        public async Task InvokeAsync(HttpContext httpContext)
        {
            try
            {
                await _next(httpContext);
            }
            catch (Exception ex)
            {
                await HandleExceptionAsync(httpContext, ex);
            }
        }

        private async Task HandleExceptionAsync(HttpContext context, Exception exception)
        {
            context.Response.ContentType = "application/json";
            var response = context.Response;

            var errorResponseData = new List<ErrorData>
            {
                new ErrorData("UNH_EX_STK_TRC", exception.StackTrace ?? string.Empty)
            };

            if (exception.InnerException != null)
            {
                errorResponseData.Add(new ErrorData("INNER_EX_MSG", exception.InnerException.Message));
                errorResponseData.Add(new ErrorData("INNER_EX_STK_TRC", exception.InnerException.StackTrace ?? string.Empty));
            }

            var errorResponse = new ErrorResponse(errorResponseData);

            switch (exception)
            {
                case UnauthorizedAccessException _:
                    context.Response.StatusCode = (int)HttpStatusCode.Unauthorized;
                    errorResponse.ErrorMessage = $"Ошибка авторизации пользователя! | {exception.Message}";
                    break;

                case ApplicationException ex:
                    if (ex.Message.Contains("Invalid Token"))
                    {
                        context.Response.StatusCode = (int)HttpStatusCode.Forbidden;
                        errorResponse.ErrorMessage = ex.Message;
                        break;
                    }
                    context.Response.StatusCode = (int)HttpStatusCode.BadRequest;
                    errorResponse.ErrorMessage = ex.Message;
                    break;

                default:
                    context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;
                    errorResponse.ErrorMessage = $"Internal server error! | {exception.Message}";
                    break;
            }

            string errorResponseJson = JsonConvert.SerializeObject(errorResponse);
            await context.Response.WriteAsync(errorResponseJson);
        }
    }
}