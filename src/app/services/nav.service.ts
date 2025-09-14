import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NavService {
  private currentPageSubject = new BehaviorSubject<string>('request');
  currentPage$ = this.currentPageSubject.asObservable();

  setCurrentPage(page: string) {
    this.currentPageSubject.next(page);
  }

  getCurrentPage(): string {
    return this.currentPageSubject.value;
  }
}
