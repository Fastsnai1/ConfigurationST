using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator.OptionsConstructor
{
    public class PossibleConfiguration
    {
        public Guid Id { get; set; }
        public bool AddOrExclude { get; set; }
        public Guid ConfigurationFk { get; set; }
        public Configuration? Configuration { get; set; }
        public Guid OptionZipFk { get; set; }
        public OptionZip? OptionZip { get; set; }
    }
}