using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator
{
    public class Conf_Dir_Rule
    {
        public Guid Id { get; set; }

        public IEnumerable<Conf_Dir_RuleCondition>? RuleConditions { get; set; }
        public Conf_Dir_Param? SelectParam { get; set; }
        public Guid SelectParamFK { get; set; }
    }
}