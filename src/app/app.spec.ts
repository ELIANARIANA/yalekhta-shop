import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the home page at the root route', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'Handgemacht. Für deinen schönsten Tag.',
    );
  });

  it('should toggle dark mode from the header switch', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const toggle = compiled.querySelector<HTMLButtonElement>('.theme-switch')!;
    const root = document.documentElement;

    const before = root.getAttribute('data-theme');
    toggle.click();
    await fixture.whenStable();

    const after = root.getAttribute('data-theme');
    expect(after).not.toBe(before);
    expect(toggle.getAttribute('aria-checked')).toBe(String(after === 'dark'));
  });

  it('should translate the header accessibility labels', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    (compiled.querySelectorAll<HTMLButtonElement>('.lang-switcher button')[1]).click(); // EN
    await fixture.whenStable();

    expect(compiled.querySelector('.lang-switcher')?.getAttribute('aria-label')).toBe(
      'Choose language',
    );
    expect(compiled.querySelector('.theme-switch')?.getAttribute('aria-label')).toBe('Dark mode');
  });
});
