import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <header class="header">
      <h2 class="title">Sara King</h2>

      <!-- Navigation -->
      <nav class="nav">
        <a
          routerLink="/"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
          >Home</a
        >
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/projects" routerLinkActive="active">Projects</a>
        <a routerLink="/resume" routerLinkActive="active">Resume</a>
      </nav>
    </header>

    <!-- Main content -->
    <main class="content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [
    `
      :host {
        display: block;
        font-family: Arial, sans-serif;
        background: #1c1c24;
        color: #eee;
        min-height: 100vh;
      }

      /* Header with name + nav in one bar */
      .header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        background: #2a2a33;
        padding: 1rem 2rem;
        gap: 1.5rem;
      }

      .title {
        font-size: 1.5rem;
        color: #fff;
        margin: 0;
      }

      /* Navigation links */
      .nav {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 2rem;
      }

      .nav a {
        color: #eee;
        text-decoration: none;
        font-weight: 500;
        padding: 0.6rem 1rem;
        border-radius: 6px;
        transition: background 0.25s ease, color 0.25s ease;
      }

      .nav a:hover,
      .nav a.active {
        background: #678cec;
        color: #000;
      }

      .content {
        padding: 2rem;
      }

      @media (max-width: 600px) {
        .header {
          flex-direction: column;
          text-align: center;
        }

        .nav {
          gap: 1rem;
        }
      }
    `,
  ],
})
export class AppComponent {}
