import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ChatRequest, ChatResponse } from '../models/chat-request.model';

@Injectable({ providedIn: 'root' })
export class AiApiService {
  private readonly apiBaseUrl = `${environment.apiBaseUrl}/api/ai`;

  constructor(private readonly http: HttpClient) {}

  healthCheck(): Observable<{ status: string; service: string; provider: string; configured: boolean }> {
    return this.http.get<{ status: string; service: string; provider: string; configured: boolean }>(`${this.apiBaseUrl}/health`);
  }

  sendChat(request: ChatRequest): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(`${this.apiBaseUrl}/chat`, request);
  }
}
