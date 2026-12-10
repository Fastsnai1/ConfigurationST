using Microsoft.EntityFrameworkCore;
using Svel.Integration.Zacazchik.Models;

namespace Svel.ConfigurationST.DAL
{
    public class ViewCTInMamoryContext : DbContext
    {
        public DbSet<TransformerView> TransformerView { get; set; }

        public ViewCTInMamoryContext(DbContextOptions<ViewCTInMamoryContext> options) : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<TransformerView>(b =>
            {
                b.HasKey(e => e.Id);
            });
        }
    }
}