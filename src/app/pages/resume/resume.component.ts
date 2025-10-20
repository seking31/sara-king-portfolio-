import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="resume" role="document" aria-label="Resume: Sara E. King">
      <!-- LEFT SIDEBAR -->
      <aside class="sidebar" aria-label="Sidebar">
        <section class="block">
          <h2 class="block-title">Contact</h2>
          <ul class="contact">
            <li><a href="tel:+17204471285">720-447-1285</a></li>
            <li>
              <a href="mailto:sara&#64;sara-king.com">sara&#64;sara-king.com</a>
            </li>
            <li>Milwaukee, WI</li>
          </ul>
        </section>

        <hr class="divider" aria-hidden="true" />

        <section class="block">
          <h2 class="block-title">Skills</h2>
          <ul class="bullets">
            <li>React.js</li>
            <li>Next.js</li>
            <li>JavaScript, TypeScript</li>
            <li>Redux</li>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>Python</li>
            <li>CSS, Tailwind</li>
            <li>API Integration</li>
            <li>Test Driven Development</li>
            <li>Playwright</li>
            <li>Google Lighthouse</li>
            <li>Accessibility & Inclusive Design</li>
          </ul>
        </section>

        <hr class="divider" aria-hidden="true" />

        <section class="block">
          <h2 class="block-title">Education</h2>
          <ul class="stacked">
            <li>
              <div class="school">University of Colorado-Denver</div>
              <div class="meta">BA, Philosophy</div>
            </li>
            <li>
              <div class="school">Galvanize Inc</div>
              <div class="meta">Full Stack Development</div>
            </li>
            <li>
              <div class="school">Bellevue University</div>
              <div class="meta">BS, Web Development</div>
            </li>
          </ul>
        </section>

        <hr class="divider" aria-hidden="true" />

        <section class="block">
          <h2 class="block-title">Certifications</h2>
          <ul class="stacked">
            <li>
              <div class="school">Python Programming Certificate</div>
              <div class="meta">2023 · Cornell University</div>
            </li>
            <li>
              <div class="school">Soft Skills for Success</div>
              <div class="meta">2023 · ANCORA</div>
            </li>
            <li>
              <div class="school">
                Undergraduate Certificate in Artificial Intelligence
              </div>
              <div class="meta">2024 · Wilmington University</div>
            </li>
          </ul>
        </section>
      </aside>

      <!-- MAIN COLUMN -->
      <main class="main">
        <header class="nameblock">
          <h1 class="name">S A R A&nbsp; E.&nbsp; K I N G</h1>
          <p class="role">Full Stack Developer</p>
          <hr class="rule" aria-hidden="true" />
        </header>

        <section class="section">
          <h2 class="section-title">Profile</h2>
          <p class="lead">
            Engineer with 6 years’ experience designing and developing
            accessible, user-centered software solutions. Skilled in JavaScript,
            TypeScript, React, Node.js, HTML, and CSS. Passionate about
            inclusive UX development with a strong product sense and attention
            to accessibility standards. Effective collaborator with Product,
            Design, and cross-functional engineering teams to deliver compliant,
            high-impact user interfaces.
          </p>
        </section>

        <section class="section">
          <h2 class="section-title">Work Experience</h2>

          <article class="job">
            <div class="job-header">
              <h3 class="job-company">Kohl’s</h3>
              <span class="job-dates">2021 – Current</span>
            </div>
            <div class="job-title">Software Engineer</div>
            <ul class="bullets">
              <li>
                Developed APIs using Express.js to validate data pipelines for
                Machine Learning, ensuring high-quality, accessible data
                handling in complex systems.
              </li>
              <li>
                Mentored interns in best practices for accessible UI development
                and front-end architecture, fostering inclusive design thinking
                and code quality.
              </li>
              <li>
                Built internal tools using React.js and Next.js, prioritizing
                accessibility features such as semantic HTML, keyboard
                navigation, and screen reader support, leading to improved
                workflows and user satisfaction.
              </li>
            </ul>
          </article>

          <article class="job">
            <div class="job-header">
              <h3 class="job-company">World Wide Technology</h3>
              <span class="job-dates">2019 – 2021</span>
            </div>
            <div class="job-title">Software Engineer</div>
            <ul class="bullets">
              <li>
                Contributed to multiple enterprise projects as a full-stack
                developer, including an accessible inventory management and POS
                system for an international pizza chain.
              </li>
              <li>
                Developed primarily with React.js, Redux, Node.js, and Express,
                emphasizing performance, scalability, and accessibility best
                practices.
              </li>
              <li>
                Served as ReactJS SME, guiding component architecture,
                accessibility implementation, and design system integration.
              </li>
            </ul>
          </article>

          <article class="job">
            <div class="job-header">
              <h3 class="job-company">Vertafore</h3>
              <span class="job-dates">2017 – 2019</span>
            </div>
            <div class="job-title">Test Engineer</div>
            <ul class="bullets">
              <li>Wrote unit tests for both back-end and front-end systems.</li>
              <li>Developed and maintained testing plans.</li>
              <li>Automated test cases in Selenium across browsers.</li>
            </ul>
          </article>
        </section>
      </main>
    </article>
  `,
  styles: [
    `
      /* ============ THEME TOKENS ============ */
      :host {
        --bg: #f7faf9;
        --ink: #1e2330;
        --muted: #5a6275;
        --sidebar-bg: #dff1ee; /* soft aqua/teal like the screenshot */
        --rule: #c8d6d2;
        --accent: #2c7d7d;
        --chip: #e9f4f2;
        --bullet: #2f4a66;

        display: block;
        color: var(--ink);
        background: var(--bg);
        font: 400 15px/1.6 system-ui, -apple-system, 'Segoe UI', Roboto, Arial,
          sans-serif;
        padding: 24px;
      }

      /* ============ LAYOUT ============ */
      .resume {
        max-width: 960px;
        margin: 0 auto;
        background: #fff;
        box-shadow: 0 6px 24px rgba(20, 30, 40, 0.08);
        display: grid;
        grid-template-columns: 300px 1fr;
        gap: 0;
      }

      .sidebar {
        background: var(--sidebar-bg);
        padding: 28px 24px;
        border-right: 1px solid var(--rule);
      }

      .main {
        padding: 36px 40px;
      }

      /* ============ HEADERS ============ */
      .nameblock {
        text-align: center;
        margin-bottom: 22px;
      }
      .name {
        margin: 0;
        letter-spacing: 0.45rem;
        font-weight: 700;
        font-size: 34px;
      }
      .role {
        margin: 6px 0 14px;
        letter-spacing: 0.35rem;
        text-transform: uppercase;
        color: var(--muted);
        font-size: 12px;
      }
      .rule {
        border: 0;
        height: 1px;
        background: linear-gradient(
          90deg,
          transparent,
          var(--rule),
          transparent
        );
      }

      .section {
        margin-top: 24px;
      }
      .section-title {
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.25rem;
        text-transform: uppercase;
        color: var(--muted);
        margin: 10px 0 8px;
      }

      /* ============ SIDEBAR BLOCKS ============ */
      .block + .divider {
        margin: 18px 0;
      }
      .divider {
        border: 0;
        height: 1px;
        background: rgba(0, 0, 0, 0.08);
      }
      .block-title {
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.25rem;
        text-transform: uppercase;
        color: #2e3a3a;
        margin: 0 0 8px;
      }

      .contact {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .contact li + li {
        margin-top: 6px;
      }
      .contact a {
        color: inherit;
        text-decoration: none;
        border-bottom: 1px dashed rgba(0, 0, 0, 0.2);
      }
      .contact a:hover {
        color: var(--accent);
        border-bottom-color: var(--accent);
      }

      .bullets {
        margin: 8px 0 0 1.1em;
      }
      .bullets li {
        margin: 6px 0;
      }
      .bullets li::marker {
        color: var(--bullet);
      }

      .stacked {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .stacked li + li {
        margin-top: 12px;
      }
      .school {
        font-weight: 700;
      }
      .meta {
        color: var(--muted);
        font-size: 13px;
      }

      /* ============ BODY TEXT ============ */
      .lead {
        color: var(--ink);
      }

      /* ============ JOBS ============ */
      .job {
        margin-top: 16px;
      }
      .job-header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
      }
      .job-company {
        margin: 0;
        font-size: 16px;
        letter-spacing: 0.08rem;
        text-transform: none;
      }
      .job-dates {
        color: var(--muted);
        font-size: 13px;
        white-space: nowrap;
      }
      .job-title {
        color: var(--muted);
        font-weight: 700;
        margin: 2px 0 4px;
      }

      /* ============ RESPONSIVE ============ */
      @media (max-width: 820px) {
        .resume {
          grid-template-columns: 1fr;
        }
        .sidebar {
          border-right: 0;
          border-bottom: 1px solid var(--rule);
        }
        .name {
          letter-spacing: 0.3rem;
          font-size: 30px;
        }
      }

      /* ============ PRINT ============ */
      @media print {
        :host {
          padding: 0;
          background: #fff;
        }
        .resume {
          box-shadow: none;
          max-width: none;
        }
        .sidebar {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      }
    `,
  ],
})
export class ResumeComponent {}
