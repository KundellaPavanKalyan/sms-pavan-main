using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace FmrSchool.Api.Controllers;

public record AdmissionEnquiryDto(
    [Required, MaxLength(200)] string ParentName,
    [Required, EmailAddress, MaxLength(200)] string Email,
    [Required, MaxLength(50)] string Phone,
    [Required, MaxLength(200)] string StudentName,
    [Required, MaxLength(50)] string Grade,
    [MaxLength(4000)] string? Message);

[ApiController]
[Route("api/[controller]")]
public class AdmissionsController : ControllerBase
{
    private static readonly List<AdmissionEnquiryDto> Store = new();

    [HttpPost("enquiry")]
    public IActionResult Submit([FromBody] AdmissionEnquiryDto dto)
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
