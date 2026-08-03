import { Routes } from '@angular/router';
import { appRouteGuard } from './core/guards/app-route.guard';
import { AiChatComponent } from './shared/components/ai-chat/ai-chat.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home-page.component').then((m) => m.HomeComponent),
    canActivate: [appRouteGuard]
  },
  {
    path: 'pricing',
    loadComponent: () => import('./features/pricing/pricing-page.component').then((m) => m.PricingComponent),
    canActivate: [appRouteGuard]
  },
  {
    path: 'testimonials',
    loadComponent: () => import('./features/testimonials/testimonials-page.component').then((m) => m.TestimonialsComponent),
    canActivate: [appRouteGuard]
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact-page.component').then((m) => m.ContactComponent),
    canActivate: [appRouteGuard]
  },
  { path: 'chat', component: AiChatComponent },
  { path: '**', redirectTo: 'home' }
];
