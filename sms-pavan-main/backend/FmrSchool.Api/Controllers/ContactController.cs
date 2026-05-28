using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace FmrSchool.Api.Controllers;

public record ContactMessageDto(
    [Required, MaxLength(200)] string Name,
    [Required, EmailAddress, MaxLength(200)] string Email,
    [MaxLength(50)] string? Phone,
    [Required, MaxLength(4000)] string Message);

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private static readonly List<ContactMessageDto> Store = new();

    [HttpPost("message")]
    public IActionResult Submit([FromBody] ContactMessageDto dto)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        lock (Store)
        {
            Store.Add(dto);
        }

        return Ok(new { id = Guid.NewGuid().ToString("N") });
    }
}
