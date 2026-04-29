import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule, SlicePipe, UpperCasePipe } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';

export interface Project {
  id: number;
  title: string;
  description: string;
  featured: boolean;
  imageUrl?: string;
  demo_url?: string;
  tags: string[]; 
  repos: { label: string; url: string }[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SlicePipe, UpperCasePipe], 
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'] 
})
export class ProjectsComponent implements OnInit {
  projects = signal<Project[]>([]);
  isLoading = signal(true);

  private portfolioService = inject(PortfolioService);

  ngOnInit() {
    this.loadProjects();
  }

  private loadProjects() {
    this.portfolioService.getProjects().subscribe({
      next: (data) => {
        this.projects.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Failed to load projects:', err);
        this.isLoading.set(false);
      }
    });
  }

  
  getTechIcon(tag: string): string {
    const iconMap: Record<string, string> = {
      'Angular': 'devicon-angularjs-plain',
      'TypeScript': 'devicon-typescript-plain',
      'Laravel': 'devicon-laravel-plain',
      'PHP': 'devicon-php-plain',
      'MySQL': 'devicon-mysql-plain',
      'Java': 'devicon-java-plain',
      'HTML': 'devicon-html5-plain',
      'CSS': 'devicon-css3-plain',
      'SCSS': 'devicon-sass-original',
      'Flutter': 'devicon-flutter-plain',
      'Dart': 'devicon-dart-plain',
      'Kotlin': 'devicon-kotlin-plain',
      'Firebase': 'devicon-firebase-plain',
      'Tailwind': 'devicon-tailwindcss-original',
      'Git': 'devicon-git-plain'
    };

    return `devicon-${tag.toLowerCase()}-plain colored`;
  }

 
  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/images/project-placeholder.webp'; // Fallback to a nice themed placeholder
  }
  getProjectImage(project: Project, index: number): string {
    // Use the image from the database/service if it exists
    if (project.imageUrl && project.imageUrl.trim() !== '') {
      return project.imageUrl;
    }

    
    return index % 2 === 0 ? 'assets/images/project1.png' : 'assets/images/project2.png';
  }
}