import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductDetail } from './product-detail';
import { LanguageService } from '../services/language';

describe('ProductDetail', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ProductDetail],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  async function render(slug: string) {
    const fixture = TestBed.createComponent(ProductDetail);
    fixture.componentRef.setInput('slug', slug);
    await fixture.whenStable();
    return fixture;
  }

  it('should show the product name, price on request and the Instagram link', async () => {
    const el: HTMLElement = (await render('yalekhta-assyrian-flag')).nativeElement;

    expect(el.querySelector('h1')?.textContent).toContain('Yalekhta Assyrische Flagge');
    expect(el.textContent).toContain('Preis auf Anfrage');
    expect(el.querySelector('a.button')?.getAttribute('href')).toContain('instagram.com');
  });

  it('should translate the product when the language changes', async () => {
    const fixture = await render('yalekhta-assyrian-flag');
    TestBed.inject(LanguageService).setLanguage('ar');
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toContain('يالخثا العلم الآشوري');
    expect(el.textContent).toContain('السعر عند الطلب');
  });

  it('should show a message for an unknown product', async () => {
    const el: HTMLElement = (await render('does-not-exist')).nativeElement;
    expect(el.querySelector('h1')).toBeNull();
    expect(el.textContent).toContain('Dieses Produkt wurde nicht gefunden.');
  });
});
