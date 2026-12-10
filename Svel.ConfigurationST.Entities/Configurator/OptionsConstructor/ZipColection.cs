using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator.OptionsConstructor
{
    public class ZipColection
    {
        public Guid Id { get; set; }
        public int Quantity { get; set; }
        public bool AddOrExclude { get; set; }
        public Guid ZipMaterialFk { get; set; }
        public ZipMaterial? ZipMaterial { get; set; }
        public Guid OptionZipFk { get; set; }
        public OptionZip? OptionZip { get; set; }
    }
}