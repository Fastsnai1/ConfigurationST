using Newtonsoft.Json;
using System.Net;

namespace Svel.ConfigurationST.MainWebUiApp.ExceptionsHttpHandling
{
    public class GlobalExceptionHandlingMiddleware
    {
        private readonly RequestDelegate _next;
        //private readonly ILogger _logger;

        public GlobalExceptionHandlingMiddleware(RequestDelegate next/*, ILogger logger*/)
        {
            _next = next;
            //_logger = logger;
        }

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
                case ApplicationException ex:
                    if (ex.Message.Contains("Invalid Token"))
                    {
                        response.StatusCode = (int)HttpStatusCode.Forbidden;
                        errorResponse.ErrorMessage = ex.Message;
                        break;
                    }
                    response.StatusCode = (int)HttpStatusCode.BadRequest;
                    errorResponse.ErrorMessage = ex.Message;
                    break;

                default:
                    response.StatusCode = (int)HttpStatusCode.InternalServerError;
                    errorResponse.ErrorMessage = $"Internal server error! | {exception.Message}";
                    break;
            }

            string errorResponseJson = JsonConvert.SerializeObject(errorResponse);
            await context.Response.WriteAsync(errorResponseJson);
        }
    }
}