import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  testimonials = [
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
  ];
}
