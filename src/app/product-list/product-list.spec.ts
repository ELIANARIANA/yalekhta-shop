import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductList } from './product-list';
import { ProductService } from '../services/products';

describe('ProductList', () => {
  let fixture: ComponentFixture<ProductList>;
  let el: HTMLElement;
  let total: number;

  const cardCount = () => el.querySelectorAll('app-product-card').length;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductList);
    el = fixture.nativeElement;
    total = TestBed.inject(ProductService).products().length;
    await fixture.whenStable();
  });

  it('should show all products by default', () => {
    expect(cardCount()).toBe(total);
  });

  it('should filter by the category query parameter', async () => {
    fixture.componentRef.setInput('category', 'kopalla');
    await fixture.whenStable();

    const expected = TestBed.inject(ProductService)
      .products()
      .filter((p) => p.category === 'kopalla').length;
    expect(cardCount()).toBe(expected);
  });

  it('should ignore an unknown category', async () => {
    fixture.componentRef.setInput('category', 'shoes');
    await fixture.whenStable();
    expect(cardCount()).toBe(total);
  });

  it('should search in every language', async () => {
    const input = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    input.value = 'with crown'; // English name, while the page is in German
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(cardCount()).toBeGreaterThan(0);
    expect(cardCount()).toBeLessThan(total);
  });

  it('should find Yalekhta products when searching for "Tanztuch"', async () => {
    const input = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    input.value = 'tanztuch';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const yalekhtaCount = TestBed.inject(ProductService)
      .products()
      .filter((p) => p.category === 'yalekhta').length;
    expect(cardCount()).toBe(yalekhtaCount);
  });

  it('should say so when nothing matches', async () => {
    const input = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    input.value = 'xyz-nothing';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(cardCount()).toBe(0);
    expect(el.textContent).toContain('Keine Produkte gefunden.');
  });
});
