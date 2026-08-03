import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PricingPageService, PricingPlan } from './pricing-page.service';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing-page.component.html',
  styleUrls: ['./pricing-page.component.css'],
  providers: [PricingPageService]
})
export class PricingComponent implements OnInit {
  plans: PricingPlan[] = [];

  constructor(private readonly pricingPageService: PricingPageService) {}

  ngOnInit(): void {
    this.pricingPageService.getPlans().subscribe((plans) => (this.plans = plans));
  }
}
