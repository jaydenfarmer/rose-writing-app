import { Component } from '@angular/core';
import { NavService } from '../../services/nav.service';

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  imports: [],
  templateUrl: './portfolio-page.html',
  styleUrl: './portfolio-page.css',
})
export class PortfolioPage {
  constructor(private navService: NavService) {}

  navigateToRequest() {
    this.navService.setCurrentPage('request');
  }
}
