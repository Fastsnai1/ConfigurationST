using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator.OptionsConstructor
{
    public class OptionName
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string? ShortName { get; set; }
        public string? ElementNumberOV { get; set; }
        public IEnumerable<OptionZip>? OptionZips { get; set; }
        public Guid OptionTypeFk { get; set; }
        public OptionType? OptionType { get; set; }
    }
}