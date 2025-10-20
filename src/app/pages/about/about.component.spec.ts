import { TestBed } from '@angular/core/testing';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent], // standalone component
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render the name "Sara E. King"', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const nameEl = element.querySelector('.name');
    expect(nameEl).toBeTruthy();
    expect(nameEl?.textContent?.trim()).toBe('Sara E. King');
  });

  it('should render the role "Full-Stack Software Engineer"', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const roleEl = element.querySelector('.role');
    expect(roleEl?.textContent?.trim()).toBe('Full-Stack Software Engineer');
  });

  it('should have exactly two paragraphs in the professional summary', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const paragraphs = element.querySelectorAll('.summary p');
    expect(paragraphs.length).toBe(2);
    expect(paragraphs[0].textContent).toContain('full-stack software engineer');
    expect(paragraphs[1].textContent).toContain('diversity');
  });

  it('should include a section with class "home" and a hero header', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('section.home')).toBeTruthy();
    expect(element.querySelector('header.hero')).toBeTruthy();
  });
});
