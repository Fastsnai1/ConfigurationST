using Microsoft.Data.Sqlite;

namespace Svel.ConfigurationST.DAL
{
    /// <summary>
    /// Резолвит строку подключения к SQLite: относительный путь (data/configurator.db)
    /// привязывается к корню репозитория, чтобы оба приложения работали с одним файлом БД
    /// независимо от рабочего каталога процесса.
    /// </summary>
    public static class DbPathResolver
    {
        public static string Resolve(string connectionString)
        {
            var builder = new SqliteConnectionStringBuilder(connectionString);
            if (string.IsNullOrWhiteSpace(builder.DataSource) || Path.IsPathRooted(builder.DataSource))
            {
                return connectionString;
            }

            var root = FindRepoRoot();
            builder.DataSource = Path.GetFullPath(Path.Combine(root, builder.DataSource));
            return builder.ToString();
        }

        public static string FindRepoRoot()
        {
            var dir = new DirectoryInfo(AppContext.BaseDirectory);
            while (dir != null)
            {
                if (File.Exists(Path.Combine(dir.FullName, "ConfigurationST.slnx"))
                    || File.Exists(Path.Combine(dir.FullName, "Sol.slnx"))
                    || Directory.Exists(Path.Combine(dir.FullName, ".git")))
                {
                    return dir.FullName;
                }
                dir = dir.Parent;
            }
            return AppContext.BaseDirectory;
        }
    }
}
