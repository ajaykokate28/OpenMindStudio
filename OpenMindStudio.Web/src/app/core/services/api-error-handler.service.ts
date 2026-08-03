import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiErrorHandlerService {
  handleError(error: HttpErrorResponse) {
    const message = error.error?.message ?? error.message ?? 'An unexpected API error occurred.';
    console.error('API Error:', message);
    return throwError(() => new Error(message));
  }
}
