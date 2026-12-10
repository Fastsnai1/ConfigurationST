using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Svel.ConfigurationST.Entities.Configurator;

namespace Svel.ConfigurationST.DAL.Configurator.SqlMapping
{
    public class Configurator_Rule_Config : IEntityTypeConfiguration<Conf_Dir_Rule>
    {
        public void Configure(EntityTypeBuilder<Conf_Dir_Rule> builder)
        {
            builder.HasKey(e => e.Id);
            builder
                .HasOne(e => e.SelectParam)
                .WithOne(e => e.Rule)
                .HasPrincipalKey<Conf_Dir_Param>(e => e.Id)
                .HasForeignKey<Conf_Dir_Rule>(e => e.SelectParamFK)
                .IsRequired(true)
                .OnDelete(DeleteBehavior.ClientCascade);
        }
    }
}