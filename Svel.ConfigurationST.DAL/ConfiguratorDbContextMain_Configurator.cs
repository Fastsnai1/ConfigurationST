using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL.Configurator;
using Svel.ConfigurationST.DAL.Configurator.SqlMapping;
using Svel.ConfigurationST.Entities.Configurator;

namespace Svel.ConfigurationST.DAL
{
    public partial class ConfiguratorDbContextMain : IConfiguratorDbContext
    {
        public DbSet<Conf_Dir_TypeParam> Conf_TypeParam { get; set; }
        public DbSet<Conf_Dir_Param> Conf_Param { get; set; }
        public DbSet<Conf_Dir_Rule> Conf_Rule { get; set; }
        public DbSet<Conf_Dir_RuleCondition> Conf_RuleCondition { get; set; }
        public DbSet<Conf_Dir_TypeValue> Conf_TypeValue { get; set; }

        public void ConfigureConfiguratorDbStructure(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new Configurator_Param_Config());
            modelBuilder.ApplyConfiguration(new Configurator_Rule_Config());
            modelBuilder.ApplyConfiguration(new Configurator_RuleCondition_Config());
            modelBuilder.ApplyConfiguration(new Configurator_TypeParam_Config());
        }
    }
}