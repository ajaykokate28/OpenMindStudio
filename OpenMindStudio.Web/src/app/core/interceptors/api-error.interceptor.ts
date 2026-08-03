import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { ApiErrorHandlerService } from '../services/api-error-handler.service';

@Injectable()
export class ApiErrorInterceptor implements HttpInterceptor {
  constructor(private readonly apiErrorHandlerService: ApiErrorHandlerService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => this.apiErrorHandlerService.handleError(error))
    );
  }
}
