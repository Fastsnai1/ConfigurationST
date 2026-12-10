using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator.OptionsConstructor
{
    public class OptionType
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string? ShortName { get; set; }
        public int Position { get; set; }
        public bool IsBool { get; set; } = false;
        public IEnumerable<OptionName>? OptionNames { get; set; }
    }
}