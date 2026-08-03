namespace OpenMindStudio.Models;

public sealed class AiOptions
{
    public const string SectionName = "AiOptions";

    public string Endpoint { get; set; } = string.Empty;
    public string ApiKey { get; set; } = string.Empty;
    public string DeploymentName { get; set; } = string.Empty;

    public bool IsAzureConfigured()
    {
        return !string.IsNullOrWhiteSpace(Endpoint) &&
               !string.IsNullOrWhiteSpace(ApiKey) &&
               !string.IsNullOrWhiteSpace(DeploymentName);
    }
}
