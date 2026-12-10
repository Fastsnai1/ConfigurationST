using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Svel.Integration.Zacazchik.Models
{
    public class FiltersView
    {
        public string? Power { get; set; }
        public string? VoltagePrimary { get; set; }
        public int PhasesQuantity { get; set; }
    }
}