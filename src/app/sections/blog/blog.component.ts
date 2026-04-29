import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.component.html',
})
export class BlogComponent implements OnInit {
  blogs = signal<any[]>([]);
  isLoading = signal(true);
  isEmpty = signal(false);

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.portfolioService.getBlog().subscribe({
      next: (data) => {
        this.blogs.set(data);
        this.isEmpty.set(data.length === 0);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Blog error:', err);
        this.isLoading.set(false);
        this.isEmpty.set(true);
      }
    });
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year:  'numeric',
      month: 'long',
      day:   'numeric',
    });
  }
}