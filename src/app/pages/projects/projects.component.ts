import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  link: string;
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
            <div class="content">
              <h3>{{ p.title }}</h3>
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
      title: 'Angular Application',
      link: 'https://github.com/seking31/Angular-2',
    },
    {
      title: 'Express Application',
      link: 'https://github.com/seking31/King_8.1',
    },
    {
      title: 'REST API',
      link: 'https://github.com/seking31/RESTFul-API',
    },
    {
      title: 'NoSQL',
      link: 'https://github.com/seking31/NoSQL',
    },
  ];
}
