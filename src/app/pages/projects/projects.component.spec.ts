import { TestBed } from '@angular/core/testing';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent], // standalone component
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render the section title "My Projects"', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const heading = el.querySelector('h2');
    expect(heading?.textContent?.trim()).toBe('My Projects');
  });

  it('should render a card for each project', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const cards = el.querySelectorAll('.card');
    const component = fixture.componentInstance;

    expect(cards.length).toBe(component.projects.length);
  });

  it('should display the correct project titles', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const titles = Array.from(el.querySelectorAll('.content h3')).map((h3) =>
      h3.textContent?.trim()
    );
    const expectedTitles = [
      'Angular Application',
      'Express Application',
      'REST API',
      'NoSQL',
    ];
    expect(titles).toEqual(expectedTitles);
  });

  it('should have correct project links with target="_blank" and rel="noopener noreferrer"', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const anchors = Array.from(el.querySelectorAll('.card a'));
    const component = fixture.componentInstance;

    expect(anchors.length).toBe(component.projects.length);

    anchors.forEach((a, i) => {
      expect(a.getAttribute('href')).toBe(component.projects[i].link);
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });

  it('should render an arrow (→) inside each card link', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const arrows = Array.from(el.querySelectorAll('.card .arrow')).map((span) =>
      span.textContent?.trim()
    );
    arrows.forEach((arrow) => expect(arrow).toBe('→'));
  });
});
