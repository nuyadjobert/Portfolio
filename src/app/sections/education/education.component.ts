import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
})
export class EducationComponent implements OnInit {
  // Use any[] or define a proper interface
  education = signal<any[]>([]);
  isLoading = signal(true);

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.portfolioService.getEducation().subscribe({
      next: (data) => {
        // THE FIX: Loop through the data and ensure every certification has a showPreview property
        const enhancedData = data.map((edu: any) => ({
          ...edu,
          certifications: edu.certifications?.map((cert: any) => ({
            ...cert,
            showPreview: false // Initialize it so Angular can track the change
          })) || []
        }));

        this.education.set(enhancedData);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Education error:', err);
        this.isLoading.set(false);
      }
    });
  }

  // Optional: A helper method to toggle to keep HTML clean
  toggleCert(cert: any) {
    cert.showPreview = !cert.showPreview;
  }
}