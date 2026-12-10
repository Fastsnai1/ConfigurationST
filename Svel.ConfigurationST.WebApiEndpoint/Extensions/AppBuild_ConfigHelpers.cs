using Svel.ConfigurationST.WebApiEndpoint.Models;

namespace Svel.ConfigurationST.WebApiEndpoint.Extensions
{
    public static class AppBuild_ConfigHelpers
    {
        public static WebApplicationBuilder SetupConfig(this WebApplicationBuilder builder, Action<AppCfgData>? cfgDataAction = null, Action<IConfiguration>? cfgAction = null)
        {
            ArgumentNullException.ThrowIfNull(builder);
            AppCfgData cfgData = new();
            if (cfgDataAction != null) cfgDataAction(cfgData);

            if (!string.IsNullOrEmpty(cfgData.CfgBasePath)) builder.Configuration.SetBasePath(cfgData.CfgBasePath);

            if (cfgData.CfgFiles != null)
            {
                foreach (var file in cfgData.CfgFiles)
                {
                    builder.Configuration.AddJsonFile(file.cfgFileName, file.optional);
                }
            }

            //!? если вызывающему коду нужно сделать что-то особенное с конфигурацией во время построения приложения
            if (cfgAction != null) cfgAction(builder.Configuration);

            return builder;
        }
    }
}