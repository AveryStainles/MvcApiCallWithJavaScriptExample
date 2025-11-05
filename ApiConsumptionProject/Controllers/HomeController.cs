using Microsoft.AspNetCore.Mvc;

namespace ApiConsumptionProject.Controllers
{
    public class HomeController : Controller
    {
        [HttpGet]
        public IActionResult Index() => View();

        [HttpGet]
        public IActionResult JsonFetchExample() => View();

        [HttpGet]
        public IActionResult XmlRequestExample() => View();
    }
}
