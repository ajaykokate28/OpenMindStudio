using Microsoft.Extensions.Options;
using OpenMindStudio.Models;
using OpenMindStudio.Services;

namespace OpenMindStudio.Extensions;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddOpenMindStudioServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<AiOptions>(configuration.GetSection(AiOptions.SectionName));

        services.AddSingleton<IAiResponseService>(serviceProvider =>
        {
            var aiOptions = serviceProvider.GetRequiredService<IOptions<AiOptions>>().Value;

            if (aiOptions.IsAzureConfigured())
            {
                return new AzureOpenAiResponseService(serviceProvider.GetRequiredService<IOptions<AiOptions>>());
            }

            return new StaticAiResponseService();
        });

        return services;
    }
}
