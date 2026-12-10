using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator
{
    public class Conf_Dir_TypeValue
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public IEnumerable<Conf_Dir_TypeParam>? TypeParams { get; set; }
    }
}