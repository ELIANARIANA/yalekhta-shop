import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('should not save the system theme without a user choice', () => {
    TestBed.inject(ThemeService);
    TestBed.tick();
    expect(localStorage.getItem('theme')).toBeNull();
  });

  it('should save the theme when the user toggles it', () => {
    const service = TestBed.inject(ThemeService);
    const before = service.theme();
    service.toggle();
    TestBed.tick();

    expect(service.theme()).not.toBe(before);
    expect(localStorage.getItem('theme')).toBe(service.theme());
    expect(document.documentElement.getAttribute('data-theme')).toBe(service.theme());
  });

  it('should restore a saved theme', () => {
    localStorage.setItem('theme', 'dark');
    expect(TestBed.inject(ThemeService).theme()).toBe('dark');
  });
});
