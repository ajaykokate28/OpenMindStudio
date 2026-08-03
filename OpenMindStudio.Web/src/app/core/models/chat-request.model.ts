export interface ChatRequest {
  prompt: string;
  context?: string | null;
}

export interface ChatResponse {
  answer: string;
  generatedAtUtc: string;
  prompt: string;
  context?: string | null;
}
