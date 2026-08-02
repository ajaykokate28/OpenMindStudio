using DotNetAIStarter.Models;
using DotNetAIStarter.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Configuration.AddEnvironmentVariables();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "OpenMind Studio API",
        Version = "v1",
        Description = "A .NET AI starter application for chat-style assistant workflows and Azure OpenAI-ready integrations."
    });
});
builder.Services.Configure<AiOptions>(builder.Configuration.GetSection("AiOptions"));

var aiOptions = builder.Configuration.GetSection("AiOptions").Get<AiOptions>();
var hasAzureConfiguration = aiOptions is not null &&
    !string.IsNullOrWhiteSpace(aiOptions.Endpoint) &&
    !string.IsNullOrWhiteSpace(aiOptions.ApiKey) &&
    !string.IsNullOrWhiteSpace(aiOptions.DeploymentName);

if (hasAzureConfiguration)
{
    builder.Services.AddSingleton<IAiResponseService, AzureOpenAiResponseService>();
}
else
{
    builder.Services.AddSingleton<IAiResponseService, StaticAiResponseService>();
}

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.MapGet("/api/ai/health", () => Results.Ok(new
{
    status = "ok",
    service = "openmind-studio",
    provider = hasAzureConfiguration ? "azure-openai" : "static",
    configured = hasAzureConfiguration
}));

app.MapPost("/api/ai/chat", async (ChatRequest request, IAiResponseService aiResponseService, CancellationToken cancellationToken) =>
{
    if (string.IsNullOrWhiteSpace(request.Prompt))
    {
        return Results.BadRequest(new { error = "Prompt is required." });
    }

    var answer = await aiResponseService.GetResponseAsync(request, cancellationToken);

    return Results.Ok(new
    {
        answer,
        generatedAtUtc = DateTime.UtcNow,
        prompt = request.Prompt,
        context = request.Context
    });
})
.WithName("ChatWithAi")
.WithOpenApi();

app.Run();
