import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface HomeFeature {
  title: string;
  text: string;
}

export interface HomeStat {
  value: string;
  label: string;
}

@Injectable()
export class HomePageService {
  getFeatures(): Observable<HomeFeature[]> {
    return of([
      {
        title: 'Conversational intelligence',
        text: 'Design assistant experiences that feel precise, contextual, and human-centered.'
      },
      {
        title: 'Enterprise-ready AI',
        text: 'Deploy secure AI workflows with a backend that is built for change and scale.'
      },
      {
        title: 'Operational velocity',
        text: 'Move from concept to polished product with a development path that stays agile.'
      }
    ]);
  }

  getStats(): Observable<HomeStat[]> {
    return of([
      { value: '24/7', label: 'AI lifecycle support' },
      { value: '< 2s', label: 'response orchestration' },
      { value: 'Edge + Cloud', label: 'delivery architecture' }
    ]);
  }
}
