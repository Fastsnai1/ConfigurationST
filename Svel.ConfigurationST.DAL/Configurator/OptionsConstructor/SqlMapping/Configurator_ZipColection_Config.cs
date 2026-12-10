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
    public class Configurator_ZipColection_Config : IEntityTypeConfiguration<ZipColection>
    {
        public void Configure(EntityTypeBuilder<ZipColection> builder)
        {
            builder.HasKey(e => e.Id);
            builder
                .HasOne(e => e.OptionZip)
                .WithMany(e => e.ZipColections)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.OptionZipFk)
                .IsRequired(true)
                .OnDelete(DeleteBehavior.ClientCascade);

            builder
                .HasOne(e => e.ZipMaterial)
                .WithMany(e => e.ZipColections)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.ZipMaterialFk)
                .IsRequired(true)
                .OnDelete(DeleteBehavior.ClientCascade);
        }
    }
}