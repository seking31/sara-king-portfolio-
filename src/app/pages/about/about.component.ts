import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="home" aria-labelledby="home-title">
      <header class="hero">
        <h1 id="home-title" class="name">Sara E. King</h1>
        <p class="role">Full-Stack Software Engineer</p>
      </header>

      <article class="summary" aria-label="Professional summary">
        <p>
          Sara E. King is a full-stack software engineer with deep experience in
          React, Node.js, Next.js, Redux, TypeScript, and Playwright. She
          specializes in building reliable, user-focused applications and
          emphasizes thorough testing and accessibility in every stage of
          development. With over six years of experience, Sara combines
          technical expertise with a strong commitment to creating inclusive,
          user-centered digital experiences.
        </p>

        <p>
          Her work is guided by a passion for diversity, inclusion, and ethical
          technology. With a B.A. in Philosophy and a minor in Psychology, Sara
          brings a thoughtful, people-centered approach to problem-solving and
          team collaboration. She is currently completing her B.S. in Computer
          Science, expected December 2025, further strengthening her foundation
          in modern software engineering practices.
        </p>
      </article>
    </section>
  `,
  styles: [
    `
      :host {
        --bg: #0f1220;
        --surface: #1b1f2f;
        --text: #e9ecf5;
        --muted: #a9b1c6;
        --accent: #678cec;

        display: block;
        color: var(--text);
        background: radial-gradient(
            1000px 600px at 10% -10%,
            rgba(103, 140, 236, 0.15),
            transparent 60%
          ),
          radial-gradient(
            800px 500px at 110% 0%,
            rgba(80, 199, 199, 0.14),
            transparent 60%
          ),
          var(--bg);
        min-height: 100dvh;
        font: 400 16px/1.6 system-ui, -apple-system, 'Segoe UI', Roboto, Arial,
          sans-serif;
      }

      .home {
        max-width: 960px;
        margin: 0 auto;
        padding: 48px 24px;
      }

      .hero {
        text-align: center;
        margin-bottom: 20px;
      }

      .name {
        margin: 0 0 6px;
        font-size: clamp(28px, 5vw, 40px);
        letter-spacing: 0.08em;
        font-weight: 800;
        background: linear-gradient(90deg, var(--accent), #50c7c7);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .role {
        margin: 0;
        color: var(--muted);
        text-transform: uppercase;
        letter-spacing: 0.3em;
        font-size: 12px;
      }

      .summary {
        margin: 20px auto 0;
        background: color-mix(in oklch, var(--surface) 85%, white 15%);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 14px;
        padding: 22px 22px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
      }

      .summary p {
        margin: 0 0 12px;
        color: var(--text);
      }

      .summary p:last-child {
        margin-bottom: 0;
      }

      @media (min-width: 720px) {
        .summary {
          padding: 28px 32px;
        }
      }
    `,
  ],
})
export class AboutComponent {}
