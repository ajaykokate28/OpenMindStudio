import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AiApiService } from '../services/ai-api.service';

export const appRouteGuard: CanActivateFn = () => {
  const aiApiService = inject(AiApiService);

  return aiApiService.healthCheck().pipe(
    map(() => true),
    catchError(() => of(false))
  );
};
