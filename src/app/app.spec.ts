import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Yalekhta & Assyrian Crafts');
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
});
