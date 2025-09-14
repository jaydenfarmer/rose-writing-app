import { Component } from '@angular/core';
import { NavService } from '../../services/nav.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [AsyncPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  currentPage$: typeof this.navService.currentPage$;

  constructor(private navService: NavService) {
    this.currentPage$ = this.navService.currentPage$;
  }

  setPage(page: string) {
    this.navService.setCurrentPage(page);
  }
}
