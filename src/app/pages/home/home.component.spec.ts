import { TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent], // standalone component
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should initialize 42 sparks', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const component = fixture.componentInstance;
    expect(component.sparks.length).toBe(42);
    // Each spark should have required properties
    component.sparks.forEach((s) => {
      expect(s.left).toContain('%');
      expect(s.top).toContain('%');
      expect(s.size).toContain('px');
      expect(s.duration).toContain('s');
      expect(s.delay).toContain('s');
      expect(typeof s.opacity).toBe('number');
    });
  });

  it('trackByIndex should return the index', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const component = fixture.componentInstance;
    expect(component.trackByIndex(5, component.sparks[5])).toBe(5);
  });

  it('should render the hero title "Sara E. King"', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const titleEl = el.querySelector('.title');
    expect(titleEl).toBeTruthy();
    expect(titleEl?.textContent?.replace(/\s+/g, ' ').trim()).toContain(
      'Sara E. King'
    );
  });

  it('should render the subtitle "Full-Stack Software Engineer"', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const subtitleEl = el.querySelector('.subtitle');
    expect(subtitleEl?.textContent?.trim()).toBe(
      'Full-Stack Software Engineer'
    );
  });

  it('should render the tagline about building web apps', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const taglineEl = el.querySelector('.tagline');
    expect(taglineEl?.textContent).toContain('reliable');
    expect(taglineEl?.textContent).toContain('inclusive');
    expect(taglineEl?.textContent).toContain('web apps');
  });

  it('should include the aura and sparkles containers', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.aura')).toBeTruthy();
    expect(el.querySelector('.sparkles')).toBeTruthy();
  });

  it('should render a <span.spark> element for each spark', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const sparkEls = el.querySelectorAll('.sparkles .spark');
    expect(sparkEls.length).toBe(42);
  });
});
