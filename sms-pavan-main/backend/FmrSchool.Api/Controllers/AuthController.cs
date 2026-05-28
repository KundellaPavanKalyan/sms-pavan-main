using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace FmrSchool.Api.Controllers;

public record LoginRequest(string Username, string Password, string Role);

public record LoginResponse(string AccessToken, string Username, string Role, int ExpiresInSeconds);

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private static readonly Dictionary<string, (string Password, string Role)> Users = new()
    {
        ["admin"] = ("admin123", "admin"),
        ["staff"] = ("staff123", "staff"),
        ["parent"] = ("parent123", "parent"),
        ["student"] = ("student123", "student"),
    };

    private readonly IConfiguration _configuration;

    public AuthController(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest body)
    {
        if (string.IsNullOrWhiteSpace(body.Username) || string.IsNullOrWhiteSpace(body.Password) || string.IsNullOrWhiteSpace(body.Role))
            return BadRequest("Username, password, and role are required.");

        if (!Users.TryGetValue(body.Username.Trim(), out var creds))
            return Unauthorized();

        if (!string.Equals(creds.Password, body.Password, StringComparison.Ordinal))
            return Unauthorized();

        if (!string.Equals(creds.Role, body.Role, StringComparison.OrdinalIgnoreCase))
            return Unauthorized("Role does not match this account.");

        var token = CreateToken(body.Username.Trim(), creds.Role);
        return Ok(new LoginResponse(token, body.Username.Trim(), creds.Role, (int)TimeSpan.FromHours(8).TotalSeconds));
    }

    private string CreateToken(string username, string role)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, username),
            new Claim(ClaimTypes.Name, username),
            new Claim(ClaimTypes.Role, role),
        };

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddHours(8),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
