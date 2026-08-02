using Azure;
using Azure.AI.OpenAI;
using DotNetAIStarter.Models;
using OpenAI.Chat;

namespace DotNetAIStarter.Services;

public sealed class AzureOpenAiResponseService : IAiResponseService
{
    private readonly AzureOpenAIClient _client;
    private readonly AiOptions _options;

    public AzureOpenAiResponseService(IConfiguration configuration)
    {
        _options = configuration.GetSection("AiOptions").Get<AiOptions>() ?? new AiOptions();

        if (string.IsNullOrWhiteSpace(_options.Endpoint) ||
            string.IsNullOrWhiteSpace(_options.ApiKey) ||
            string.IsNullOrWhiteSpace(_options.DeploymentName))
        {
            throw new InvalidOperationException("Azure OpenAI configuration is incomplete. Set the AiOptions section in configuration.");
        }

        var endpoint = new Uri(_options.Endpoint);
        var credential = new AzureKeyCredential(_options.ApiKey);
        _client = new AzureOpenAIClient(endpoint, credential);
    }

    public async Task<string> GetResponseAsync(ChatRequest request, CancellationToken cancellationToken = default)
    {
        var chatClient = _client.GetChatClient(_options.DeploymentName);
        var messages = new List<ChatMessage>
        {
            new SystemChatMessage("You are a helpful assistant for a .NET AI starter application."),
            new UserChatMessage(request.Prompt)
        };

        var completion = await chatClient.CompleteChatAsync(messages, cancellationToken: cancellationToken);
        return completion.Value.Content[0].Text;
    }
}
