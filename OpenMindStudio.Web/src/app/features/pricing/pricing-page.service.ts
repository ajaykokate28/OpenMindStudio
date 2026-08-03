import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
}

@Injectable()
export class PricingPageService {
  getPlans(): Observable<PricingPlan[]> {
    return of([
      {
        name: 'Starter',
        price: '$0',
        description: 'Prototype your AI workflows and validate product-market fit quickly.',
        features: ['1 AI endpoint', 'Static starter service', 'Local development support']
      },
      {
        name: 'Growth',
        price: '$49',
        description: 'Scale reliable AI experiences with flexible configurations and stronger delivery velocity.',
        features: ['Azure OpenAI integration', 'Advanced configuration', 'Team-ready API structure']
      },
      {
        name: 'Enterprise',
        price: '$149',
        description: 'Mission-critical path for high-trust product deployments and broader business workflows.',
        features: ['Security-first architecture', 'Custom workflow design', 'Deployment readiness support']
      }
    ]);
  }
}
