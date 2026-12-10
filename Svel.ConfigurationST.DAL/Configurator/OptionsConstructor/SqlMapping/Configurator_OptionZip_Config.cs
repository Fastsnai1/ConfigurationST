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
    public class Configurator_OptionZip_Config : IEntityTypeConfiguration<OptionZip>
    {
        public void Configure(EntityTypeBuilder<OptionZip> builder)
        {
            builder.HasKey(e => e.Id);
            builder
                .HasOne(e => e.OptionName)
                .WithMany(e => e.OptionZips)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.OptionNameFk)
                .IsRequired(true);
        }
    }
}