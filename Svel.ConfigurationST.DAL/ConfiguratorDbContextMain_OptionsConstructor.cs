using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.DAL.Configurator;
using Svel.ConfigurationST.DAL.Configurator.OptionsConstructor.SqlMapping;
using Svel.ConfigurationST.DAL.Configurator.SqlMapping;
using Svel.ConfigurationST.Entities.Configurator;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;

namespace Svel.ConfigurationST.DAL
{
    public partial class ConfiguratorDbContextMain : IOptionsConstructorDbContext
    {
        public DbSet<ZipMaterial> ZipMaterial { get; set; }
        public DbSet<ZipColection> ZipColection { get; set; }
        public DbSet<OptionType> OptionType { get; set; }
        public DbSet<OptionName> OptionName { get; set; }
        public DbSet<OptionZip> OptionZip { get; set; }
        public DbSet<PossibleConfiguration> PossibleConfiguration { get; set; }
        public DbSet<Configuration> Configuration { get; set; }
        public DbSet<PriceType> PriceType { get; set; }
        public DbSet<PriceList> PriceList { get; set; }

        public void ConfigureOptionsConstructorDbStructure(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<PriceType>()
                .HasIndex(e => e.PriceTypeNumber)
                .IsUnique();
            modelBuilder.Entity<OptionZip>()
                .HasIndex(e => e.Designation)
                .IsUnique();
            modelBuilder.Entity<ZipMaterial>()
                .HasIndex(e => e.Designation)
                .IsUnique();
            modelBuilder.Entity<OptionType>()
                .HasIndex(e => e.Name)
                .IsUnique();
            modelBuilder.Entity<OptionName>()
                .HasIndex(e => new { e.OptionTypeFk, e.Name })
                .IsUnique();
            modelBuilder.Entity<ZipColection>()
                .HasIndex(e => new { e.OptionZipFk, e.ZipMaterialFk })
                .IsUnique();
            modelBuilder.Entity<PriceList>()
                .HasIndex(e => e.Designation)
                .IsUnique();
            modelBuilder.ApplyConfiguration(new Configurator_Configuration_Config());
            modelBuilder.ApplyConfiguration(new Configurator_OptionName_Config());
            modelBuilder.ApplyConfiguration(new Configurator_OptionZip_Config());
            modelBuilder.ApplyConfiguration(new Configurator_PossibleConfiguration_Config());
            modelBuilder.ApplyConfiguration(new Configurator_ZipColection_Config());
        }
    }
}