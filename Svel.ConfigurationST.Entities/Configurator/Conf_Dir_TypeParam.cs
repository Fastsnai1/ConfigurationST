using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.ConfigurationST.Entities.Configurator
{
    public class Conf_Dir_TypeParam
    {
        public Guid Id { get; set; }

        ///
        /// Название типа параметра например Мощность
        ///
        public string Name { get; set; }

        public int Position { get; set; }
        public bool IsInputParam { get; set; }
        public bool IsRequiredParameter { get; set; }
        public string? MeasurementUnit { get; set; }

        public IEnumerable<Conf_Dir_Param>? Params { get; set; }
        public Conf_Dir_TypeValue? TypeValue { get; set; }
        public Guid TypeValueFK { get; set; }
    }
}