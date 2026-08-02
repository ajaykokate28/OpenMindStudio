import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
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
  ];

  stats = [
    { value: '24/7', label: 'AI lifecycle support' },
    { value: '< 2s', label: 'response orchestration' },
    { value: 'Edge + Cloud', label: 'delivery architecture' }
  ];
}
