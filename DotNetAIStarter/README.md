# OpenMind Studio

OpenMind Studio is a professional .NET AI starter application built with ASP.NET Core for lightweight AI chat and Azure OpenAI-ready integrations.

## Project Vision

This starter provides a clean foundation for building intelligent assistant-style applications, document-aware chat experiences, and future-ready Azure AI integrations.

## Run locally

```powershell
dotnet run
```

## Endpoints

- `GET /api/ai/health`
- `POST /api/ai/chat`

## Azure OpenAI configuration

Set the following values in `appsettings.Development.json` or environment variables:

```json
"AiOptions": {
  "Endpoint": "https://<your-resource>.openai.azure.com/",
  "ApiKey": "<your-api-key>",
  "DeploymentName": "<your-model-deployment-name>"
}
```

Or use environment variables:

```powershell
$env:AiOptions__Endpoint="https://<your-resource>.openai.azure.com/"
$env:AiOptions__ApiKey="<your-api-key>"
$env:AiOptions__DeploymentName="<your-model-deployment-name>"
```

## Current status

The app starts in static-provider mode by default so it remains runnable without Azure credentials.
