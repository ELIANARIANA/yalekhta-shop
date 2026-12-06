import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language';

describe('LanguageService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('should default to German', () => {
    const service = TestBed.inject(LanguageService);
    expect(service.currentLang()).toBe('de');
  });

  it('should save the chosen language and set lang/dir on <html>', () => {
    const service = TestBed.inject(LanguageService);
    service.setLanguage('ar');
    TestBed.tick();

    expect(localStorage.getItem('lang')).toBe('ar');
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('should restore the saved language on startup', () => {
    localStorage.setItem('lang', 'en');
    const service = TestBed.inject(LanguageService);
    expect(service.currentLang()).toBe('en');
  });

  it('should ignore an invalid saved value', () => {
    localStorage.setItem('lang', 'fr');
    const service = TestBed.inject(LanguageService);
    expect(service.currentLang()).toBe('de');
  });
});
