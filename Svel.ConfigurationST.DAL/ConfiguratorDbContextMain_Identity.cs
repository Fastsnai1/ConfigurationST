using Microsoft.EntityFrameworkCore;
using Svel.ConfigurationST.Entities.Identity;

namespace Svel.ConfigurationST.DAL
{
    public partial class ConfiguratorDbContextMain
    {
        public DbSet<AppUser> AppUsers { get; set; }
        public DbSet<AppRole> AppRoles { get; set; }
        public DbSet<AppUserRole> AppUserRoles { get; set; }

        private void ConfigureIdentityDbStructure(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<AppUser>(builder =>
            {
                builder.ToTable("AppUser");
                builder.HasKey(e => e.Id);
                builder.HasIndex(e => e.UserName).IsUnique();
                builder.Property(e => e.UserName).IsRequired();
                builder.Property(e => e.DisplayName).IsRequired();
                builder.Property(e => e.PasswordHash).IsRequired();
                builder.HasMany(e => e.UserRoles)
                    .WithOne(e => e.User)
                    .HasForeignKey(e => e.UserId);
            });

            modelBuilder.Entity<AppRole>(builder =>
            {
                builder.ToTable("AppRole");
                builder.HasKey(e => e.Id);
                builder.HasIndex(e => e.Name).IsUnique();
                builder.Property(e => e.Name).IsRequired();
                builder.HasMany(e => e.UserRoles)
                    .WithOne(e => e.Role)
                    .HasForeignKey(e => e.RoleId);
            });

            modelBuilder.Entity<AppUserRole>(builder =>
            {
                builder.ToTable("AppUserRole");
                builder.HasKey(e => new { e.UserId, e.RoleId });
                builder.HasOne(e => e.User)
                    .WithMany(e => e.UserRoles)
                    .HasForeignKey(e => e.UserId);
                builder.HasOne(e => e.Role)
                    .WithMany(e => e.UserRoles)
                    .HasForeignKey(e => e.RoleId);
            });
        }
    }
}
