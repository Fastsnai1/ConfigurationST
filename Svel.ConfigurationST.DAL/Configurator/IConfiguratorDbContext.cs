using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.Entities.Configurator;

namespace Svel.ConfigurationST.DAL.Configurator
{
    public interface IConfiguratorDbContext
    {
        DbSet<Conf_Dir_TypeParam> Conf_TypeParam { get; set; }
        DbSet<Conf_Dir_Param> Conf_Param { get; set; }
        DbSet<Conf_Dir_Rule> Conf_Rule { get; set; }
        DbSet<Conf_Dir_RuleCondition> Conf_RuleCondition { get; set; }
        DbSet<Conf_Dir_TypeValue> Conf_TypeValue { get; set; }

        void ConfigureConfiguratorDbStructure(ModelBuilder modelBuilder);
    }
}