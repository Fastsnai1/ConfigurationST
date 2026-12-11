using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Svel.ConfigurationST.DAL
{
    public class ConfiguratorDbContextMainFactory : IDesignTimeDbContextFactory<ConfiguratorDbContextMain>
    {
        public ConfiguratorDbContextMain CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<ConfiguratorDbContextMain>();
            optionsBuilder.UseSqlite(DbPathResolver.Resolve("Data Source=data/configurator.db"));
            return new ConfiguratorDbContextMain(optionsBuilder.Options);
        }
    }
}
