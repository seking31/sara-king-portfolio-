import { TestBed } from '@angular/core/testing';
import { ResumeComponent } from './resume.component';

describe('ResumeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumeComponent], // standalone component
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render the name "Sara E. King"', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const nameEl = element.querySelector('.name');
    expect(nameEl).toBeTruthy();
    expect(nameEl?.textContent).toContain('S A R A');
    expect(nameEl?.textContent).toContain('K I N G');
  });

  it('should display the role "Full Stack Developer"', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const roleEl = element.querySelector('.role');
    expect(roleEl?.textContent?.trim()).toBe('Full Stack Developer');
  });

  it('should have sidebar sections for Contact, Skills, Education, and Certifications', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const sectionTitles = Array.from(
      element.querySelectorAll('.sidebar .block-title')
    ).map((el) => el.textContent?.trim());
    expect(sectionTitles).toEqual([
      'Contact',
      'Skills',
      'Education',
      'Certifications',
    ]);
  });

  it('should list expected skills including React.js and Node.js', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const skills = Array.from(element.querySelectorAll('.bullets li')).map(
      (li) => li.textContent?.trim()
    );
    expect(skills).toContain('React.js');
    expect(skills).toContain('Node.js');
  });

  it('should include all three work experience companies', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const companies = Array.from(element.querySelectorAll('.job-company')).map(
      (el) => el.textContent?.trim()
    );
    expect(companies).toEqual(['Kohl’s', 'World Wide Technology', 'Vertafore']);
  });

  it('should include a Profile section', () => {
    const fixture = TestBed.createComponent(ResumeComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const profileSection = element.querySelector('.section-title');
    expect(profileSection?.textContent).toContain('Profile');
  });
});
