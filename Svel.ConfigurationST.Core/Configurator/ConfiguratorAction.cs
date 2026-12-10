using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Svel.Integration.Zacazchik.Models;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;

namespace Svel.ConfigurationST.Core.Configurator
{
    public static class ConfiguratorAction
    {
        private static List<string> boolZip = new() {
            "ОПН", "Катки", "Виброгасители", "Предохранитель"
        };

        private static bool GetViewZip(string nameType, TransformerView? view)
        {
            switch (nameType)
            {
                case "Катки":
                    return view.Rinks;

                case "ОПН":
                    return view.OPN;

                case "Виброгасители":
                    return view.VibrationIsolators;

                case "Предохранитель":
                    return view.Fuse;

                default:
                    return false;
            }
        }

        private static bool IsSuchAnOptionToConf(string name, Configuration conf)
        {
            return conf.PossibleConfigurations.Any(e => e.OptionZip.OptionName.OptionType.Name == name);
        }

        /// <summary>
        /// Проверка наличия обязательных опций
        /// </summary>
        /// <param name="conf"></param>
        /// <param name="view"></param>
        /// <returns></returns>
        public static bool IsFullConfiguration(Configuration conf, TransformerView? view)
        {
            foreach (var nameZip in boolZip)
            {
                if (GetViewZip(nameZip, view) && !IsSuchAnOptionToConf(nameZip, conf))
                {
                    return false;
                }
            }
            return true;
        }

        public static bool CanItBeAddOrExcluded(PossibleConfiguration option, TransformerView? view)
        {
            if (view.OPN && option.OptionZip.OptionName.OptionType.Name == "ОПН")
            {
                return !option.AddOrExclude;
            }
            if (view.Rinks && option.OptionZip.OptionName.OptionType.Name == "Катки")
            {
                return !option.AddOrExclude;
            }
            if (view.VibrationIsolators && option.OptionZip.OptionName.OptionType.Name == "Виброгасители")
            {
                return !option.AddOrExclude;
            }
            if (view.Fuse && option.OptionZip.OptionName.OptionType.Name == "Предохранитель")
            {
                return !option.AddOrExclude;
            }
            return true;
        }

        public static string GetErrMessageAddOrEx(bool addOrEx)
        {
            if (addOrEx)
            {
                return "Данная опция уже есть в ОВ";
            }
            return "Нельзя исключить эту опцию, потому что её нет в ОВ";
        }
    }
}