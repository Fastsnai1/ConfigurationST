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
    public class Configurator_Configuration_Config : IEntityTypeConfiguration<Configuration>
    {
        public void Configure(EntityTypeBuilder<Configuration> builder)
        {
            builder.HasKey(e => e.Id);
            builder.HasIndex(e => e.ProductName).IsUnique();
            builder
                .HasOne(e => e.PriceType)
                .WithMany(e => e.Configurations)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.PriceTypeFk)
                .IsRequired(false);
        }
    }
}