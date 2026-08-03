using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using OpenMindStudio.Models;
using OpenMindStudio.Services;

namespace OpenMindStudio.Controllers;

[ApiController]
[Route("api/ai")]
public sealed class AiController : ControllerBase
{
    private readonly IAiResponseService _aiResponseService;
    private readonly IOptions<AiOptions> _aiOptions;

    public AiController(IAiResponseService aiResponseService, IOptions<AiOptions> aiOptions)
    {
        _aiResponseService = aiResponseService;
        _aiOptions = aiOptions;
    }

    [HttpGet("health")]
    public ActionResult GetHealth()
    {
        var isAzureConfigured = _aiOptions.Value.IsAzureConfigured();

        return Ok(new
        {
            status = "ok",
            service = "openmind-studio",
            provider = isAzureConfigured ? "azure-openai" : "static",
            configured = isAzureConfigured
        });
    }

    [HttpPost("chat")]
    public async Task<ActionResult<ChatResponse>> Chat([FromBody] ChatRequest request, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Prompt))
        {
            return BadRequest(new { error = "Prompt is required." });
        }

        var answer = await _aiResponseService.GetResponseAsync(request, cancellationToken);

        return Ok(new ChatResponse(
            answer,
            DateTime.UtcNow,
            request.Prompt,
            request.Context));
    }
}
