import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';
import { LanguageService } from '../services/language';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Yalekhta & Assyrian Crafts');
  });

  it('should translate all UI text when the language changes', async () => {
    TestBed.inject(LanguageService).setLanguage('en');
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Current highlight');
    expect(text).toContain('Worldwide shipping from Germany');
    expect(text).not.toContain('Aktuelles Highlight');
    expect(text).not.toContain('Versand');
  });
});
