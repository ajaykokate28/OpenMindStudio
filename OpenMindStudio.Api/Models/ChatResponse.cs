namespace OpenMindStudio.Models;

public sealed record ChatResponse(
    string Answer,
    DateTime GeneratedAtUtc,
    string Prompt,
    string? Context);
