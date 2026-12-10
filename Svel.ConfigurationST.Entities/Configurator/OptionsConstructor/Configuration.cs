using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Newtonsoft.Json;

namespace Svel.ConfigurationST.Entities.Configurator.OptionsConstructor
{
    public class Configuration
    {
        public Guid Id { get; set; }
        public string ProductName { get; set; } = null!;
        public bool IsReadyToWork { get; set; } = false;

        // Полная мощность трансформатора
        public string Power { get; set; } = null!;

        // Напряжение короткого замыкания
        [JsonProperty(nameof(UK))]
        public string UK { get; set; } = null!;

        // Первичное напряжение
        public string? VoltagePrimary { get; set; }

        // Вторичное напряжение
        public string? VoltageSecondary { get; set; }

        // Полное название материала обмотки
        public string? WindingsMaterialFull { get; set; }

        // Группа подключения
        public string? ConnectionGroup { get; set; }

        // Количество фаз
        public int PhasesQuantity { get; set; }

        // Имя класса эффекта
        public string? ClassEffect { get; set; }

        // Частота работы трансформатора
        public double Frequency { get; set; }

        // Группа трансформаторов
        public string? GroupTrans { get; set; }

        // Тип регистра
        public string? TypeReg { get; set; }

        // Полное название регулирования
        private string? _regulationFull;

        public string? RegulationFull
        {
            get { return _regulationFull; }
            set
            {
                _regulationFull = NormalizeRegulationFull(value); // Перед присвоением нормализуем значение
            }
        }

        private string NormalizeRegulationFull(string? str)
        {
            if (string.IsNullOrEmpty(str))
            {
                return str; // Или можно вернуть string.Empty;
            }
            return str.Replace("х", "x");
        }

        public IEnumerable<PossibleConfiguration>? PossibleConfigurations { get; set; }

        public Guid? PriceTypeFk { get; set; }
        public PriceType? PriceType { get; set; }
    }
}