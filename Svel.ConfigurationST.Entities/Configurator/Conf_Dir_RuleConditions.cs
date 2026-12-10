using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator
{
    public class Conf_Dir_RuleCondition
    {
        public Guid Id { get; set; }
        public Conf_Dir_Rule? Rule { get; set; }
        public Guid RuleFk { get; set; }
        public Conf_Dir_Param? ParentParam { get; set; }
        public Guid ParentParamFK { get; set; }
    }
}