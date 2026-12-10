using Microsoft.Data.SqlClient;
using System.Data;
using System.Reflection;

namespace Svel.Integration.Zacazchik
{
    /// <summary>
    /// Базовый класс для репозитория БД MSSQL.
    /// То же самое что и вторая версия, только добавлена логика использования внешнего подключения на входе.
    /// </summary>
    public abstract class DefaultSqlRepo : IDisposable
    {
        private string _conn = null!;

        /// <summary>
        /// Вариант использования базового класса с входной строкой подключения.
        /// <para>Предполагается к использованию в задачах где не так много операций ввода/вывода из SQL, инициализации самого экземпляра репозитория будут происходить не слишком часто</para>
        /// </summary>
        /// <param name="connString"></param>
        /// <exception cref="ArgumentNullException"></exception>
        /// <exception cref="NotSupportedException"></exception>
        public DefaultSqlRepo(string? connString)
        {
            if (string.IsNullOrWhiteSpace(connString))
            {
                throw new ArgumentNullException(nameof(connString), $"Строка подключения не может быть пустой!");
            }
            _conn = connString;
            DbConn ??= new SqlConnection(_conn);
            _baseDirectory = Path.Combine(Path.GetDirectoryName(Assembly.GetEntryAssembly()?.Location) ?? throw new NotSupportedException(),
                "SqlScripts");
        }

        /// <summary>
        /// Вариант использования базового класса с передачей экземпляра подключения из вне
        /// <para>Предполагается к использованию в задачах где есть необходимость управления временем жизни подключения в вызывающем коде. Например в долгих циклах по обработке данных когда проще держать подключение открытым, пока операция не закончится и вызывающий код не завершит свои действия с источником данных SQL</para>
        /// </summary>
        /// <param name="externalConn"></param>
        /// <exception cref="NotSupportedException"></exception>
        public DefaultSqlRepo(IDbConnection externalConn)
        {
            DbConn = externalConn;
            _baseDirectory = Path.Combine(Path.GetDirectoryName(Assembly.GetEntryAssembly()?.Location) ?? throw new NotSupportedException(),
                "SqlScripts");
        }

        /// <summary>
        /// Экземпляр подключения
        /// </summary>
        public IDbConnection DbConn { get; set; } = null!;

        /// <summary>
        /// Получение текущего подключения к БД. Автоматически открывается если закрыто
        /// </summary>
        public IDbConnection GetOpenedDbConnection()
        {
            if (DbConn != null && DbConn.State == ConnectionState.Closed)
            {
                DbConn.Open();
            }

            return DbConn ?? throw new NullReferenceException();
        }

        public void Dispose()
        {
            if (DbConn != null)
            {
                DbConn.Dispose();
            }
        }

        #region SCRIPTS MGMT

        public void SetBaseScriptsDir(string baseScriptsDir)
        {
            _baseDirectory = baseScriptsDir;
        }

        private string _baseDirectory;
        public string BaseDirectory => _baseDirectory;

        public string GetScriptFileContent(string scriptFileName) => File.ReadAllText(Path.Combine(BaseDirectory, scriptFileName));

        #endregion SCRIPTS MGMT
    }
}