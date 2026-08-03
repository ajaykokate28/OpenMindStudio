namespace OpenMindStudio.Models;

public sealed record ChatRequest
{
    public string Prompt { get; init; } = string.Empty;
    public string? Context { get; init; }
}
