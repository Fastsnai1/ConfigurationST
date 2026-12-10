using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.Entities.Configurator;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;

namespace Svel.ConfigurationST.DAL.Configurator
{
    public interface IOptionsConstructorDbContext
    {
        DbSet<OptionType> OptionType { get; set; }
        DbSet<OptionName> OptionName { get; set; }
        DbSet<OptionZip> OptionZip { get; set; }
        DbSet<PossibleConfiguration> PossibleConfiguration { get; set; }
        DbSet<Configuration> Configuration { get; set; }
        DbSet<PriceType> PriceType { get; set; }

        void ConfigureOptionsConstructorDbStructure(ModelBuilder modelBuilder);
    }
}