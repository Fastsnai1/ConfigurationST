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
    public class Configurator_OptionName_Config : IEntityTypeConfiguration<OptionName>
    {
        public void Configure(EntityTypeBuilder<OptionName> builder)
        {
            builder.HasKey(e => e.Id);
            builder
                .HasOne(e => e.OptionType)
                .WithMany(e => e.OptionNames)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.OptionTypeFk)
                .IsRequired(true);
        }
    }
}