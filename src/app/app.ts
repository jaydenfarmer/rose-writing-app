import { Component, signal, ViewChild } from '@angular/core';
import { RequestPage } from './UI/request-page/request-page';
import { Navbar } from './components/navbar/navbar';
import { PortfolioPage } from './UI/portfolio-page/portfolio-page';
import { NavService } from './services/nav.service';
import { AsyncPipe } from '@angular/common';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RequestPage, Navbar, PortfolioPage, AsyncPipe, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  @ViewChild('requestPage') requestPage!: RequestPage;
  @ViewChild('portfolioPage') portfolioPage!: PortfolioPage;

  currentPage$: typeof this.navService.currentPage$;

  constructor(private navService: NavService) {
    this.currentPage$ = this.navService.currentPage$;
  }

  handleSubmit() {
    console.log('Request submitted');
    // this.portfolioPage.updateStuff();
  }
}
