import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-request-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './request-page.html',
  styleUrl: './request-page.css',
})
export class RequestPage {
  formData = {
    email: '',
    subject: '',
    price: '',
    projectType: '',
    description: '',
    timeline: '',
  };

  private formspreeUrl = 'https://formspree.io/f/mgvnnvzb';

  constructor(private http: HttpClient) {}
  @Output() requestSubmitted = new EventEmitter<void>();

  onSubmit() {
    console.log('Submitting form data:', this.formData);

    this.http.post(this.formspreeUrl, this.formData).subscribe({
      next: (response) => {
        console.log('Form submitted successfully', response);
        alert(
          "Request submitted successfully! We'll get back to you within 24 hours."
        );
        this.resetForm();
        this.requestSubmitted.emit();
      },
      error: (error) => {
        console.error('Error submitting form', error);
        alert('Error submitting request. Please try again.');
      },
    });
  }

  resetForm() {
    this.formData = {
      email: '',
      subject: '',
      price: '',
      projectType: '',
      description: '',
      timeline: '',
    };
  }
}
