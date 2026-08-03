import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomeFeature, HomePageService, HomeStat } from './home-page.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css'],
  providers: [HomePageService]
})
export class HomeComponent implements OnInit {
  features: HomeFeature[] = [];
  stats: HomeStat[] = [];

  constructor(private readonly homePageService: HomePageService) {}

  ngOnInit(): void {
    this.homePageService.getFeatures().subscribe((items) => (this.features = items));
    this.homePageService.getStats().subscribe((items) => (this.stats = items));
  }
}
