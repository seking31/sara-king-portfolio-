import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  link: string;
  icon: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="projects">
      <h2>My Projects</h2>

      <div class="grid">
        <div class="card" *ngFor="let p of projects">
          <a [href]="p.link" target="_blank" rel="noopener noreferrer">
            <div class="icon" *ngIf="p.icon">
              <img *ngIf="p.icon.startsWith('http')" [src]="p.icon" alt="" />
              <span *ngIf="!p.icon.startsWith('http')" class="emoji">{{
                p.icon
              }}</span>
            </div>

            <div class="content">
              <h3>{{ p.title }}</h3>
              <p>{{ p.description }}</p>
            </div>

            <span class="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
        padding: 2rem 1rem;
      }

      .projects {
        max-width: 1000px;
        margin: 0 auto;
        text-align: center;
      }

      h2 {
        font-size: clamp(1.5rem, 2vw + 1rem, 2rem);
        margin-bottom: 1.5rem;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1.5rem;
      }

      .card a {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 0.75rem;
        text-decoration: none;
        background: #fff;
        color: #000;
        border-radius: 12px;
        padding: 1rem;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      .card a:hover {
        transform: translateY(-4px);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
      }

      .icon {
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border-radius: 8px;
        background: rgba(0, 0, 0, 0.05);
        overflow: hidden;
      }

      .icon img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .emoji {
        font-size: 1.4rem;
      }

      .content {
        text-align: left;
      }

      .content h3 {
        margin: 0;
        font-size: 1.1rem;
        font-weight: 600;
      }

      .content p {
        margin: 0.25rem 0 0;
        font-size: 0.9rem;
        color: #555;
      }

      .arrow {
        font-size: 1.2rem;
        opacity: 0.6;
        transition: transform 0.2s ease;
      }

      .card a:hover .arrow {
        transform: translateX(3px);
        opacity: 1;
      }

      @media (prefers-color-scheme: dark) {
        .card a {
          background: #1e1e1e;
          color: #eee;
        }
        .content p {
          color: #bbb;
        }
      }
    `,
  ],
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'WhatABook',
      description: 'A full-stack MongoDB and Node.js app for book management.',
      link: 'https://github.com/yourusername/WhatABook',
      icon: '📚',
    },
    {
      title: 'Portfolio Website',
      description: 'Personal Angular portfolio site with responsive design.',
      link: 'https://github.com/yourusername/portfolio-angular',
      icon: '🌐',
    },
    {
      title: 'Weather Dashboard',
      description: 'Angular app fetching live weather data via API.',
      link: 'https://github.com/yourusername/weather-dashboard',
      icon: '☀️',
    },
    {
      title: 'E-Commerce Storefront',
      description: 'Demo Angular shop featuring RxJS state management.',
      link: 'https://github.com/yourusername/angular-storefront',
      icon: '🛍️',
    },
  ];
}
