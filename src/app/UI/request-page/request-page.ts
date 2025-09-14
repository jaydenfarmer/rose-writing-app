import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-request-page',
  imports: [],
  templateUrl: './request-page.html',
  styleUrl: './request-page.css',
})
export class RequestPage {
  constructor() {}
  @Output() requestSubmitted = new EventEmitter<void>();

  test() {
    this.requestSubmitted.emit();
  }
}
