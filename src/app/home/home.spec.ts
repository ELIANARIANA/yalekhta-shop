import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';
import { LanguageService } from '../services/language';
import { ProductService } from '../services/products';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let el: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should render the hero headline', () => {
    expect(el.querySelector('h1')?.textContent).toContain('Handgemacht. Für deinen schönsten Tag.');
  });

  it('should show a tile for every category and a card for every featured product', () => {
    const products = TestBed.inject(ProductService);
    expect(el.querySelectorAll('.categories a').length).toBe(products.categories.length);
    expect(el.querySelectorAll('app-product-card').length).toBe(products.featured().length);
  });

  it('should translate all UI text when the language changes', async () => {
    TestBed.inject(LanguageService).setLanguage('en');
    await fixture.whenStable();

    const text = el.textContent ?? '';
    expect(text).toContain('Featured pieces');
    expect(text).toContain('Price on request');
    expect(text).toContain('Made with love');
    expect(text).toContain('Worldwide shipping');
    expect(text).not.toContain('Preis auf Anfrage');
    expect(text).not.toContain('Versand');
  });
});
