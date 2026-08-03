import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Testimonial, TestimonialsPageService } from './testimonials-page.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials-page.component.html',
  styleUrls: ['./testimonials-page.component.css'],
  providers: [TestimonialsPageService]
})
export class TestimonialsComponent implements OnInit {
  testimonials: Testimonial[] = [];

  constructor(private readonly testimonialsPageService: TestimonialsPageService) {}

  ngOnInit(): void {
    this.testimonialsPageService.getTestimonials().subscribe((items) => (this.testimonials = items));
  }
}
