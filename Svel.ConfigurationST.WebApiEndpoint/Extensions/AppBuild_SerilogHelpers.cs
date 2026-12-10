using Serilog;
using Serilog.Events;
using Serilog.Exceptions;
using Serilog.Sinks.SystemConsole.Themes;
using Svel.ConfigurationST.WebApiEndpoint.Models;
using System.Reflection;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class AppBuild_SerilogHelpers
    {
        public static WebApplicationBuilder SetupSerilogDefaults(this WebApplicationBuilder builder, Action<AppSerilogData>? serilogAction = null)
        {
            ArgumentNullException.ThrowIfNull(builder);
            AppSerilogData serilogData = new();
            if (serilogAction != null) serilogAction(serilogData);

            builder.Host.UseSerilog((hostContext, services, loggerCfg) =>
            {
                loggerCfg.MinimumLevel.Debug()
                //!? по дефолту, две настройки ниже, перекрывают избыточные логи работы ряда библиотек зависимостей
                .MinimumLevel.Override("System.Net.Http.HttpClient", LogEventLevel.Warning)
                .MinimumLevel.Override("Microsoft.EntityFrameworkCore", LogEventLevel.Warning);

                if (serilogData.WriteToConsole)
                    loggerCfg.WriteTo.Console(LogEventLevel.Verbose, serilogData.OutputTemplate, null, null, null, SystemConsoleTheme.Literate);

                if (!serilogData.WriteToFile)
                {
                    loggerCfg.WriteTo.File(serilogData.LogFilePath,
                        LogEventLevel.Verbose,
                        serilogData.OutputTemplate, null, 1000000L,
                        null,
                        buffered: false,
                        shared: true, null, RollingInterval.Day, rollOnFileSizeLimit: true, 31);
                }

                loggerCfg.Enrich.WithProperty("Environment", builder.Environment.EnvironmentName);
                loggerCfg.Enrich.WithProperty("AppFullName", Assembly.GetExecutingAssembly().GetName().Name ?? "UNKNOWN");
                loggerCfg
                    .Enrich.FromLogContext()
                    .Enrich.WithMachineName()
                    .Enrich.WithExceptionDetails()
                    .Enrich.WithEnvironmentUserName();
            });

            return builder;
        }
    }
}