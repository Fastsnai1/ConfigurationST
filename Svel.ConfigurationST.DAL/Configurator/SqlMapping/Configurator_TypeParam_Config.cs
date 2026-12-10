using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Svel.ConfigurationST.Entities.Configurator;

namespace Svel.ConfigurationST.DAL.Configurator.SqlMapping
{
    public class Configurator_TypeParam_Config : IEntityTypeConfiguration<Conf_Dir_TypeParam>
    {
        public void Configure(EntityTypeBuilder<Conf_Dir_TypeParam> builder)
        {
            builder.HasKey(e => e.Id);

            builder
                .HasOne(e => e.TypeValue)
                .WithMany(e => e.TypeParams)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.TypeValueFK)
                .IsRequired(true);
        }
    }
}