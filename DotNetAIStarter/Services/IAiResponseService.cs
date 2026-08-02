using DotNetAIStarter.Models;

namespace DotNetAIStarter.Services;

public interface IAiResponseService
{
    Task<string> GetResponseAsync(ChatRequest request, CancellationToken cancellationToken = default);
}
