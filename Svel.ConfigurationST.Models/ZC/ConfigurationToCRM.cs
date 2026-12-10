using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Newtonsoft.Json;

namespace Svel.ConfigurationST.Models.ZC
{
    /// <summary>
    /// Конфигруция для передачи в CRM
    /// </summary>
    public class ConfigurationToCRM
    {
        public Guid Id { get; set; } // ID строки, присваивается автоматически

        /// <summary>
        /// Номер Общего вида
        /// </summary>
        [JsonProperty(nameof(NumberOV))]
        public string NumberOV { get; set; } = null!;

        /// <summary>
        /// Список включенных and изключенных ЗИП в состав
        /// </summary>
        public List<OptionToCrm>? Options { get; set; }

        /// <summary>
        /// Итоговая цена конфигурации
        /// </summary>
        public double? Price { get; set; }

        public double? PriceOV { get; set; }

        public bool IsReadyToWork { get; set; } = false;

        /// <summary>
        /// Получилось ли собрать полную конфигурацию
        /// </summary>
        public bool FullConf { get; set; } = false;
    }
}