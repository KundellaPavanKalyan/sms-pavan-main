using Microsoft.AspNetCore.Mvc;

namespace FmrSchool.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SchoolController : ControllerBase
{
    [HttpGet("info")]
    public IActionResult GetInfo()
    {
        return Ok(new
        {
            name = "FMR School",
            tagline = "Excellence in Education",
            api = ".NET Core"
        });
    }
}
