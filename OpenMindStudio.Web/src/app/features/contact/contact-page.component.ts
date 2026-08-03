import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactFormModel, ContactPageService } from './contact-page.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-page.component.html',
  styleUrls: ['./contact-page.component.css'],
  providers: [ContactPageService]
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly contactPageService: ContactPageService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      company: ['', [Validators.required, Validators.minLength(2)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const payload: ContactFormModel = this.contactForm.getRawValue();
    this.contactPageService.submitContact(payload);
    this.contactForm.reset();
    this.submitted = false;
    alert('Thanks! Your request has been received.');
  }

  get f() {
    return this.contactForm.controls;
  }
}
