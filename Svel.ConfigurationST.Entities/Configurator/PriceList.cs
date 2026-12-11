using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator
{
    /// <summary>
    /// Прайс-лист: цена по обозначению (ЗИП/изделие)
    /// </summary>
    public class PriceList
    {
        public int Id { get; set; }

        /// <summary>Обозначение (артикул)</summary>
        public string Designation { get; set; } = null!;

        /// <summary>Цена</summary>
        public double Price { get; set; }
    }
}
