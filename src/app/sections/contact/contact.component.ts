import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent {

  form = signal({
    name:    '',
    email:   '',
    message: '',
  });

  isSubmitting = signal(false);
  isSuccess    = signal(false);
  isError      = signal(false);
  errors       = signal<any>({});

  constructor(private portfolioService: PortfolioService) {}

  updateField(field: string, value: string) {
    this.form.set({ ...this.form(), [field]: value });
  }

  submit() {
    this.isSubmitting.set(true);
    this.isSuccess.set(false);
    this.isError.set(false);
    this.errors.set({});

    this.portfolioService.sendContact(this.form()).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.isSuccess.set(true);
        this.form.set({ name: '', email: '', message: '' });
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.isError.set(true);
        if (err.status === 422) {
          this.errors.set(err.error.errors);
        }
      }
    });
  }
}