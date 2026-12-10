using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Newtonsoft.Json;

namespace Svel.Integration.Zacazchik.Models
{
    public class TransformerView
    {
        public Guid Id { get; set; }
        // Дата регистрации трансформатора
        [JsonProperty(nameof(DateReg))]
        public DateTime DateReg { get; set; }
        // Дата регистрации трансформатора
        [JsonProperty(nameof(PriceValidPeriod))]
        public DateTime? PriceValidPeriod { get; set; }

        [JsonProperty(nameof(IpsId))]
        public int? IpsId { get; set; }

        [JsonProperty(nameof(Prefix))]
        public string? Prefix { get; set; }

        // Тип трансформатора
        [JsonProperty(nameof(TypeTransformer))]
        public string? TypeTransformer { get; set; }

        // Номер счётчика
        [JsonProperty(nameof(NumberOV))]
        public string? NumberOV { get; set; }

        // Номер трансформатора
        [JsonProperty(nameof(NumberTS))]
        public string? NumberTS { get; set; }

        // Имя класса эффекта
        [JsonProperty(nameof(ClassEffect))]
        public string? ClassEffect { get; set; }

        // Частота работы трансформатора
        [JsonProperty(nameof(Frequency))]
        public double Frequency { get; set; }

        // Мощность трансформатора
        [JsonProperty(nameof(Power))]
        public string? Power { get; set; }

        // Полная мощность трансформатора
        [JsonProperty(nameof(PowerFull))]
        public string? PowerFull { get; set; }

        // Первичное напряжение
        [JsonProperty(nameof(VoltagePrimary))]
        public string? VoltagePrimary { get; set; }

        // Вторичное напряжение
        [JsonProperty(nameof(VoltageSecondary))]
        public string? VoltageSecondary { get; set; }

        // Группа трансформаторов
        [JsonProperty(nameof(GroupTrans))]
        public string? GroupTrans { get; set; }

        // Количество фаз
        [JsonProperty(nameof(PhasesQuantity))]
        public int PhasesQuantity { get; set; }

        // Группа подключения
        [JsonProperty(nameof(ConnectionGroup))]
        public string? ConnectionGroup { get; set; }

        // id Группа подключения из Заказчика
        [JsonProperty(nameof(ConnectionGroup_IdZK))]
        public int? ConnectionGroup_IdZK { get; set; }

        // Материал обмотки ВН
        [JsonProperty(nameof(WindingsMaterialHVW))]
        public string? WindingsMaterialHVW { get; set; }

        // Материал обмотки НН
        [JsonProperty(nameof(WindingsMaterialLVW))]
        public string? WindingsMaterialLVW { get; set; }

        private string? _windingsMaterialFull;

        // Полное название материала обмотки
        [JsonProperty(nameof(WindingsMaterialFull))]
        public string? WindingsMaterialFull
        {
            get
            {
                return _windingsMaterialFull;
            }
            set
            {
                if (value == "Al")
                    _windingsMaterialFull = "Al/Al";
                else if (value == "Cu")
                    _windingsMaterialFull = "Cu/Cu";
                else
                    _windingsMaterialFull = value;
            }
        }

        // Полное название провайдера ВН
        [JsonProperty(nameof(VN_PROV_FULL))]
        public string? VN_PROV_FULL { get; set; }

        // Полное имя провайдера НН
        [JsonProperty(nameof(NN_PROV_FULL))]
        public string? NN_PROV_FULL { get; set; }

        // Количество параллельных обмоток ВН
        [JsonProperty(nameof(ParallelCoilsQuantityHVW))]
        public int ParallelCoilsQuantityHVW { get; set; }

        // Количество параллельных обмоток НН
        [JsonProperty(nameof(ParallelCoilsQuantityLVW))]
        public int ParallelCoilsQuantityLVW { get; set; }

        // id из заказчика Ввод ВН
        [JsonProperty(nameof(ExecutionHVW_IdZK))]
        public int? ExecutionHVW_IdZK { get; set; }

        // id из заказчика Ввод НН
        [JsonProperty(nameof(ExecutionLVW_IdZK))]
        public int? ExecutionLVW_IdZK { get; set; }

        private string? _executionHVW;

        // Ввод ВН
        [JsonProperty(nameof(ExecutionHVW))]
        public string? ExecutionHVW
        {
            get
            {
                if (_executionHVW == "без шин")
                {
                    _executionHVW = "без дополнительных шин";
                }
                return _executionHVW;
            }
            set { _executionHVW = value; }
        }

        private string? _executionLVW;

        // Ввод НН
        [JsonProperty(nameof(ExecutionLVW))]
        public string? ExecutionLVW

        {
            get
            {
                if (_executionLVW == "без шин")
                {
                    _executionLVW = "без дополнительных шин";
                }
                return _executionLVW;
            }
            set { _executionLVW = value; }
        }

        // Напряжение короткого замыкания
        [JsonProperty(nameof(UK))]
        public string? UK { get; set; }

        // Уровень PXX
        [JsonProperty(nameof(PXX))]
        public double PXX { get; set; }

        // Защитное устройство PKZ
        [JsonProperty(nameof(PKZ))]
        public double PKZ { get; set; }

        // Уровень IXX
        [JsonProperty(nameof(IXX))]
        public double IXX { get; set; }

        private string? _ip;

        // Имя IP
        [JsonProperty(nameof(IP))]
        public string? IP { get; set; }

        // Тип регистра
        [JsonProperty(nameof(TypeReg))]
        public string? TypeReg { get; set; }

        // Количество ступеней PBV вверх
        [JsonProperty(nameof(PBV_steps_UP))]
        public int PBV_steps_UP { get; set; }

        // Количество ступеней PBV вниз
        [JsonProperty(nameof(PBV_steps_DOWN))]
        public int PBV_steps_DOWN { get; set; }

        // Процент PBV
        [JsonProperty(nameof(PBV_percent))]
        public double PBV_percent { get; set; }

        // Полное название регулирования
        private string? _regulationFull;

        [JsonProperty(nameof(RegulationFull))]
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

        // Длина трансформатора
        [JsonProperty(nameof(Length))]
        public string? Length { get; set; }

        // Ширина трансформатора
        [JsonProperty(nameof(Width))]
        public string? Width { get; set; }

        // Высота трансформатора
        [JsonProperty(nameof(Height))]
        public string? Height { get; set; }

        // Габаритные размеры (Length x Width x Height)
        [JsonProperty(nameof(LWH))]
        public string? LWH { get; set; }

        // Масса трансформатора
        [JsonProperty(nameof(Weight))]
        public double Weight { get; set; }

        private string? _typeBKT;

        // Тип БКТ
        [JsonProperty(nameof(TypeBKT))]
        public string? TypeBKT
        {
            get
            {
                if (_typeBKT == null || _typeBKT == string.Empty)
                {
                    _typeBKT = "Без БКТ, датчики на клеммник";
                }
                _typeBKT = string.Join(" ", _typeBKT.Trim().Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
                return _typeBKT;
            }
            set { _typeBKT = value; }
        }

        // id из заказчика Тип БКТ
        [JsonProperty(nameof(TypeBKT_IdZK))]
        public int? TypeBKT_IdZK { get; set; }

        // Кабинет термозащиты
        [JsonProperty(nameof(ThermalProtectionCabinet))]
        public bool ThermalProtectionCabinet { get; set; }

        // Предохранитель
        [JsonProperty(nameof(Fuse))]
        public bool Fuse { get; set; }

        // Открывающийся блок питания (OPN)
        [JsonProperty(nameof(OPN))]
        public bool OPN { get; set; }

        // Катки
        [JsonProperty(nameof(Rinks))]
        public bool Rinks { get; set; }

        // Виброизоляторы
        [JsonProperty(nameof(VibrationIsolators))]
        public bool VibrationIsolators { get; set; }

        // Тип вентиляции (код)
        [JsonProperty(nameof(TypeOfVentilation))]
        public double TypeOfVentilation { get; set; }

        private string? _ventilation;

        // Имя вентиляции
        [JsonProperty(nameof(Ventilation))]
        public string? Ventilation
        {
            get { return _ventilation ?? "Нет"; }
            set { _ventilation = value; }
        }

        // Масса масла
        [JsonProperty(nameof(WeightOil))]
        public double WeightOil { get; set; }

        // Если конфигурация
        [JsonProperty(nameof(ThereIsConfiguration))]
        public bool ThereIsConfiguration { get; set; }

        [JsonProperty(nameof(SeaLevel))]
        public string? SeaLevel { get; set; }

        [JsonProperty(nameof(PR_SHIN))]
        public bool PR_SHIN { get; set; }

        [JsonProperty(nameof(ClimaticPerformance))]
        public string? ClimaticPerformance { get; set; }

        [JsonProperty(nameof(SeismicStability))]
        public string? SeismicStability { get; set; }

        private string? _temperatureClasscode;

        [JsonProperty(nameof(TemperatureClasscode))]
        public string? TemperatureClasscode
        {
            get { return _temperatureClasscode ?? "F/F"; }
            set { _temperatureClasscode = value; }
        }

        [JsonProperty(nameof(PlacementCategorycode))]
        public string? PlacementCategorycode { get; set; }

        [JsonProperty(nameof(SetLVoutputBars))]
        public bool? SetLVoutputBars { get; set; }

        [JsonProperty(nameof(NumberGH))]
        public string? NumberGH { get; set; }

        [JsonProperty(nameof(VID_PROD_TUID))]
        public int VID_PROD_TUID { get; set; }

        //Предварительная стоимость изделия
        [JsonProperty(nameof(Price))]
        public double? Price { get; set; }

        //

        // вид источника. 1 – общие виды, 2 – реестр заявок
        [JsonProperty(nameof(SourceType))]
        public int SourceType { get; set; }

        // Номер заявки
        [JsonProperty(nameof(RequestNumber))]
        public string? RequestNumber { get; set; }
        private string? _ral;

        // Код цвета RAL
        [JsonProperty(nameof(RAL))]
        public string? RAL 
        {
            get
            {
                return _ral;
            }
            set
            {
                if (value != null)
                {
                    value = value.Replace("RAL ", "");
                }
                _ral = value;
            }
        }

        // Требования к антикоррозийной защите
        [JsonProperty(nameof(CorrosionProtection))]
        public string? CorrosionProtection { get; set; }

        // Норма трудоемкости
        [JsonProperty(nameof(LaborHours))]
        public string? LaborHours { get; set; }

        // Особые условия заказа
        [JsonProperty(nameof(SpecialConditions))]
        public string? SpecialConditions { get; set; }

        // Срок разработки конструкторской документации
        [JsonProperty(nameof(DevelopmentTermKD))]
        public string? DevelopmentTermKD { get; set; }

        // Дата утверждения предварительной стоимости
        [JsonProperty(nameof(PriceIssueDate))]
        public DateTime PriceIssueDate { get; set; }

        // срок действия цены
        [JsonProperty(nameof(PriceValidityPeriod))]
        public DateTime PriceValidityPeriod { get; set; }
    }
}