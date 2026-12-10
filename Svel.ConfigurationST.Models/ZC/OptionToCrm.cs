using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Models.ZC
{
    /// <summary>
    /// Конфигруция для передачи в CRM
    /// </summary>
    public class OptionToCrm
    {
        public Guid Id { get; set; }

        public string? Name { get; set; }
        public string? NameType { get; set; }
        public string? NumberZip { get; set; }
        public bool AddOrExclude { get; set; }
        public string? MeasurementUnit { get; set; }

        public double? Price { get; set; }
    }
}