import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type Spark = {
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="wrap" aria-labelledby="hero-title">
      <!-- animated background “aura” -->
      <div class="aura"></div>

      <!-- floating sparkles -->
      <div class="sparkles" aria-hidden="true">
        <span
          *ngFor="let s of sparks; trackBy: trackByIndex"
          class="spark"
          [style.left]="s.left"
          [style.top]="s.top"
          [style.width]="s.size"
          [style.height]="s.size"
          [style.animationDuration]="s.duration"
          [style.animationDelay]="s.delay"
          [style.opacity]="s.opacity"
        ></span>
      </div>

      <!-- hero content -->
      <header class="hero">
        <h1 id="hero-title" class="title">
          <span class="shine">Sara&nbsp;E.&nbsp;King</span>
        </h1>
        <p class="subtitle">Full-Stack Software Engineer</p>
        <p class="tagline">
          I build reliable, inclusive, and delightfully fast web apps.
        </p>
      </header>
    </section>
  `,
  styles: [
    `
      :host {
        --bg: #0e1020;
        --ink: #e8ecff;
        --muted: #b8c0de;
        --accent1: #678cec; /* sapphire */
        --accent2: #50c7c7; /* teal */
        --accent3: #b05cff; /* lilac */
        --surface: #181b2e;

        display: block;
        color: var(--ink);
        background: var(--bg);
        min-height: 100dvh;
        font: 400 16px/1.6 system-ui, -apple-system, 'Segoe UI', Roboto, Arial,
          sans-serif;
        overflow: hidden;
      }

      .wrap {
        position: relative;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        padding: clamp(24px, 4vw, 48px);
        isolation: isolate; /* keep sparkles behind content */
      }

      .hero {
        position: relative;
        z-index: 2;
        text-align: center;
        max-width: 900px;
        padding: clamp(16px, 3vw, 28px);
        border-radius: 18px;
        background: color-mix(in oklch, var(--surface) 90%, white 10%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 40px 120px rgba(0, 0, 0, 0.55),
          inset 0 1px 0 rgba(255, 255, 255, 0.06);
      }

      .aura {
        position: absolute;
        inset: -20% -20%;
        z-index: 0;
        filter: blur(60px);
        background: radial-gradient(
            600px 400px at 15% 10%,
            rgba(103, 140, 236, 0.35),
            transparent 60%
          ),
          radial-gradient(
            700px 500px at 85% 15%,
            rgba(80, 199, 199, 0.35),
            transparent 60%
          ),
          radial-gradient(
            800px 600px at 50% 90%,
            rgba(176, 92, 255, 0.3),
            transparent 60%
          );
        animation: auraShift 18s ease-in-out infinite alternate;
      }

      @keyframes auraShift {
        0% {
          transform: translateY(0) scale(1);
          filter: blur(60px);
        }
        50% {
          transform: translateY(-2%) scale(1.03);
          filter: blur(70px);
        }
        100% {
          transform: translateY(1%) scale(1);
          filter: blur(60px);
        }
      }

      .sparkles {
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
      }
      .spark {
        position: absolute;
        border-radius: 999px;
        background: radial-gradient(
          circle at 30% 30%,
          #fff,
          rgba(255, 255, 255, 0.3) 40%,
          transparent 70%
        );
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.25),
          0 0 40px color-mix(in oklch, var(--accent2) 40%, transparent);
        animation-name: floatUp;
        animation-iteration-count: infinite;
        animation-timing-function: ease-in-out;
      }

      @keyframes floatUp {
        0% {
          transform: translateY(0) translateX(0) scale(1);
        }
        50% {
          transform: translateY(-30px) translateX(8px) scale(1.08);
        }
        100% {
          transform: translateY(0) translateX(0) scale(1);
        }
      }

      .title {
        margin: 0 0 8px;
        font-size: clamp(32px, 8vw, 72px);
        line-height: 1.08;
        letter-spacing: 0.02em;
        font-weight: 800;
      }
      .shine {
        background: linear-gradient(
          90deg,
          var(--accent1),
          var(--accent2),
          var(--accent3),
          var(--accent1)
        );
        background-size: 200% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: shine 8s linear infinite;
      }
      @keyframes shine {
        from {
          background-position: 0% 50%;
        }
        to {
          background-position: 200% 50%;
        }
      }

      .subtitle {
        margin: 0;
        color: var(--muted);
        text-transform: uppercase;
        letter-spacing: 0.35em;
        font-size: 12px;
      }

      .tagline {
        margin: 14px auto 24px;
        color: color-mix(in oklch, var(--ink) 95%, white 5%);
        font-size: clamp(16px, 2.5vw, 20px);
        max-width: 48ch;
      }
    `,
  ],
})
export class HomeComponent {
  sparks: Spark[] = Array.from({ length: 42 }).map((_, i) => {
    const rand = (min: number, max: number) =>
      Math.random() * (max - min) + min;
    const size = rand(6, 16); // px
    return {
      left: `${rand(0, 100)}%`,
      top: `${rand(0, 100)}%`,
      size: `${size}px`,
      duration: `${rand(6, 12)}s`,
      delay: `${rand(-6, 2)}s`,
      opacity: rand(0.35, 0.9),
    };
  });

  trackByIndex = (_: number, __: Spark) => _;
}
