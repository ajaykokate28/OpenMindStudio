using DotNetAIStarter.Models;

namespace DotNetAIStarter.Services;

public sealed class StaticAiResponseService : IAiResponseService
{
    public Task<string> GetResponseAsync(ChatRequest request, CancellationToken cancellationToken = default)
    {
        var prompt = request.Prompt?.Trim();

        if (string.IsNullOrWhiteSpace(prompt))
        {
            return Task.FromResult("Please provide a prompt to continue.");
        }

        if (prompt.Contains("hello", StringComparison.OrdinalIgnoreCase) ||
            prompt.Contains("hi", StringComparison.OrdinalIgnoreCase))
        {
            return Task.FromResult("Hello! I am your .NET AI starter assistant. Ask me about the app, features, or next steps.");
        }

        if (prompt.Contains("project", StringComparison.OrdinalIgnoreCase) ||
            prompt.Contains("plan", StringComparison.OrdinalIgnoreCase))
        {
            return Task.FromResult("A good next step is to replace the starter response service with Azure OpenAI or a vector search-based RAG workflow.");
        }

        return Task.FromResult($"I received your prompt: \"{prompt}\". This starter app is ready to be connected to a real AI provider.");
    }
}
