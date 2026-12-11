using Microsoft.EntityFrameworkCore;
using Svel.Integration.Zacazchik.Models;

namespace Svel.ConfigurationST.DAL
{
    public partial class ConfiguratorDbContextMain
    {
        public DbSet<TransformerView> TransformerView { get; set; }
    }
}
