using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Svel.ConfigurationST.Entities.Configurator.OptionsConstructor;

namespace Svel.ConfigurationST.DAL.Configurator.OptionsConstructor.SqlMapping
{
    public class Configurator_PossibleConfiguration_Config : IEntityTypeConfiguration<PossibleConfiguration>
    {
        public void Configure(EntityTypeBuilder<PossibleConfiguration> builder)
        {
            builder.HasKey(e => e.Id);
            builder
                .HasOne(e => e.OptionZip)
                .WithMany(e => e.PossibleConfigurations)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.OptionZipFk)
                .IsRequired(true);

            builder
                .HasOne(e => e.Configuration)
                .WithMany(e => e.PossibleConfigurations)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.ConfigurationFk)
                .IsRequired(true);
        }
    }
}