using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator.OptionsConstructor
{
    public class OptionZip
    {
        public Guid Id { get; set; }
        public string? Name { get; set; }
        public string? MeasurementUnit { get; set; }
        public int ArtId { get; set; }
        public bool IsVirtualZip { get; set; } = false;
        public string Designation { get; set; } = null!;
        public IEnumerable<PossibleConfiguration>? PossibleConfigurations { get; set; }
        public IEnumerable<ZipColection>? ZipColections { get; set; }
        public Guid OptionNameFk { get; set; }
        public OptionName? OptionName { get; set; }
    }
}