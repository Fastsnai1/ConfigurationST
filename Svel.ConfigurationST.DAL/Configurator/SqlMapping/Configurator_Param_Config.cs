using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Svel.ConfigurationST.Entities.Configurator;

namespace Svel.ConfigurationST.DAL.Configurator.SqlMapping
{
    public class Configurator_Param_Config : IEntityTypeConfiguration<Conf_Dir_Param>
    {
        public void Configure(EntityTypeBuilder<Conf_Dir_Param> builder)
        {
            builder.HasKey(e => e.Id);
            builder
                .HasOne(e => e.TypeParam)
                .WithMany(e => e.Params)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.TypeParamFK)
                .IsRequired(true)
                .OnDelete(DeleteBehavior.ClientCascade);
        }
    }
}