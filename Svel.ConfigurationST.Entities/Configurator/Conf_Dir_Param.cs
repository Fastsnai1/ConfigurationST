using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator
{
    public class Conf_Dir_Param
    {
        public Guid Id { get; set; }

        public string Value { get; set; }
        public string? IdDirZK { get; set; }
        public string? ElementNumberOV { get; set; }
        public Conf_Dir_Rule? Rule { get; set; }
        public Conf_Dir_TypeParam? TypeParam { get; set; }
        public Guid TypeParamFK { get; set; }
        public IEnumerable<Conf_Dir_RuleCondition>? RuleConditions { get; set; }
    }
}