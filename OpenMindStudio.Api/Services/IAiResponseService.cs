using OpenMindStudio.Models;

namespace OpenMindStudio.Services;

public interface IAiResponseService
{
    Task<string> GetResponseAsync(ChatRequest request, CancellationToken cancellationToken = default);
}
