using Microsoft.AspNetCore.Mvc;

namespace Svel.ConfigurationST.MainWebUiApp.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index() => View("~/Views/Home/ConfiguratorIndex.cshtml");

        public IActionResult ConfiguratorIndex() => View("~/Views/Home/ConfiguratorIndex.cshtml");

        public IActionResult ConfiguratorConstructor() => View("~/Views/Home/ConfiguratorConstructor.cshtml");

        [HttpGet("partial-page/{pageCode}")]
        public IActionResult GetPartialPageHtml([FromRoute] string pageCode) => pageCode switch
        {
            "application-tables" => PartialView("~/Views/ConfiguratorPartialPages/_ApplicationTables_MainPage.cshtml"),
            "options-constructor" => PartialView("~/Views/ConfiguratorPartialPages/_OptionsConstructor_MainPage.cshtml"),
            _ => NotFound(),
        };
    }
}
