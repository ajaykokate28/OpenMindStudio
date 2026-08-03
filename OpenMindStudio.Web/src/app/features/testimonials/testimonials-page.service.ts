import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

@Injectable()
export class TestimonialsPageService {
  getTestimonials(): Observable<Testimonial[]> {
    return of([
      {
        quote: 'OpenMind Studio gave our team a clear route from concept to intelligent product delivery.',
        author: 'A. Rivera',
        role: 'Product Lead'
      },
      {
        quote: 'The platform helped us move faster without sacrificing clarity, structure, or trust.',
        author: 'S. Chen',
        role: 'Solutions Architect'
      },
      {
        quote: 'This feels like the balance startup teams need: elegant, flexible, and genuinely scalable.',
        author: 'L. Patel',
        role: 'Engineering Manager'
      }
    ]);
  }
}
