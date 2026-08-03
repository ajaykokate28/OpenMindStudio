import { Injectable } from '@angular/core';

export interface ContactFormModel {
  name: string;
  email: string;
  company: string;
  message: string;
}

@Injectable()
export class ContactPageService {
  submitContact(payload: ContactFormModel): void {
    console.log('Contact request submitted:', payload);
  }
}
