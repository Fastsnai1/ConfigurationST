using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator.OptionsConstructor
{
    public class ZipMaterial
    {
        public Guid Id { get; set; }
        public string? Name { get; set; }
        public string? MeasurementUnit { get; set; }
        public string Designation { get; set; } = null!;
        public IEnumerable<ZipColection>? ZipColections { get; set; }
    }
}