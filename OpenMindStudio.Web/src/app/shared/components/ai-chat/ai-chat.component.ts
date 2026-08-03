import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ChatRequest } from '../../core/models/chat-request.model';
import { AiApiService } from '../../core/services/ai-api.service';

@Component({
  selector: 'app-ai-chat',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ai-chat.component.html',
  styleUrls: ['./ai-chat.component.css']
})
export class AiChatComponent implements OnInit {
  responseText = '';
  isLoading = false;

  chatForm = this.fb.nonNullable.group({
    prompt: ['', Validators.required],
    context: ['']
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly aiApiService: AiApiService
  ) {}

  ngOnInit(): void {
    this.aiApiService.healthCheck().subscribe({
      next: () => {
        this.responseText = 'API connection available.';
      },
      error: () => {
        this.responseText = 'API connection unavailable.';
      }
    });
  }

  submit(): void {
    if (this.chatForm.invalid) {
      this.chatForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const payload: ChatRequest = this.chatForm.getRawValue();

    this.aiApiService.sendChat(payload)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (response) => {
          this.responseText = response.answer;
        },
        error: () => {
          this.responseText = 'Unable to process the chat request right now.';
        }
      });
  }
}
