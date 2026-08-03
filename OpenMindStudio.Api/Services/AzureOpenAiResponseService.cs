using Azure;
using Azure.AI.OpenAI;
using Microsoft.Extensions.Options;
using OpenAI.Chat;
using OpenMindStudio.Models;

namespace OpenMindStudio.Services;

public sealed class AzureOpenAiResponseService : IAiResponseService
{
    private readonly AzureOpenAIClient _client;
    private readonly AiOptions _options;

    public AzureOpenAiResponseService(IOptions<AiOptions> options)
    {
        _options = options.Value;

        if (!_options.IsAzureConfigured())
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
