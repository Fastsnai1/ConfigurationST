using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Svel.ConfigurationST.Entities.Configurator;

namespace Svel.ConfigurationST.DAL.Configurator.SqlMapping
{
    public class Configurator_RuleCondition_Config : IEntityTypeConfiguration<Conf_Dir_RuleCondition>
    {
        public void Configure(EntityTypeBuilder<Conf_Dir_RuleCondition> builder)
        {
            builder.HasKey(e => e.Id);

            builder
                .HasOne(e => e.Rule)
                .WithMany(e => e.RuleConditions)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.RuleFk)
                .IsRequired(true)
                .OnDelete(DeleteBehavior.ClientCascade);

            builder
                .HasOne(e => e.ParentParam)
                .WithMany(e => e.RuleConditions)
                .HasPrincipalKey(e => e.Id)
                .HasForeignKey(e => e.ParentParamFK)
                .IsRequired(true)
                .OnDelete(DeleteBehavior.ClientCascade);
        }
    }
}