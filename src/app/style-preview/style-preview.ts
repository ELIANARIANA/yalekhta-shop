import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, effect, inject, signal } from '@angular/core';

type DesignStyle = 'royal' | 'minimal' | 'festive';
type HeroMedia = 'video' | 'photo';
const STORAGE_KEY = 'design-preview';
const HERO_STORAGE_KEY = 'hero-preview';

/**
 * TEMPORARY dev-only switch to compare design styles (src/styles-minimal.css, styles-festive.css)
 * and, for Minimal, a hero photo or video (sets <html data-hero="photo">).
 * Delete once the sister has chosen. Not translated on purpose: it is never shown to customers.
 */
@Component({
  selector: 'app-style-preview',
  template: `
    <div class="panel">
      @if (current() === 'minimal') {
        <div class="switch" role="group" aria-label="Hero preview">
          <span>Hero</span>
          @for (h of heroOptions; track h) {
            <button type="button" [class.active]="hero() === h" (click)="hero.set(h)">
              {{ h }}
            </button>
          }
        </div>
      }
      <div class="switch" role="group" aria-label="Design preview">
        <span>Design</span>
        @for (s of styles; track s) {
          <button type="button" [class.active]="current() === s" (click)="current.set(s)">
            {{ s }}
          </button>
        }
      </div>
    </div>
  `,
  styles: `
    .panel {
      position: fixed;
      bottom: 1rem;
      inset-inline-end: 1rem;
      z-index: 100;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.4rem;
    }
    .switch {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.3rem 0.3rem 0.3rem 0.9rem;
      border-radius: 999px;
      background: #111;
      color: #fff;
      font: 600 0.75rem/1 system-ui, sans-serif;
      box-shadow: 0 6px 20px rgb(0 0 0 / 0.3);
    }
    button {
      padding: 0.45rem 0.8rem;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: #bbb;
      text-transform: capitalize;
    }
    button.active {
      background: #fff;
      color: #111;
    }
  `,
})
export class StylePreview {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly styles: readonly DesignStyle[] = ['royal', 'minimal', 'festive'];
  protected readonly current = signal<DesignStyle>(this.saved());
  protected readonly heroOptions: readonly HeroMedia[] = ['video', 'photo'];
  protected readonly hero = signal<HeroMedia>(this.savedHero());

  constructor() {
    effect(() => {
      const style = this.current();
      const root = this.document.documentElement;
      if (style === 'royal') {
        root.removeAttribute('data-style');
      } else {
        root.setAttribute('data-style', style);
      }
      if (this.isBrowser) {
        localStorage.setItem(STORAGE_KEY, style);
      }
    });

    effect(() => {
      const hero = this.hero();
      const root = this.document.documentElement;
      if (hero === 'photo') {
        root.setAttribute('data-hero', 'photo');
      } else {
        root.removeAttribute('data-hero');
      }
      if (this.isBrowser) {
        localStorage.setItem(HERO_STORAGE_KEY, hero);
      }
    });
  }

  private saved(): DesignStyle {
    const saved = this.isBrowser ? localStorage.getItem(STORAGE_KEY) : null;
    return this.styles.find((s) => s === saved) ?? 'minimal';
  }

  private savedHero(): HeroMedia {
    const saved = this.isBrowser ? localStorage.getItem(HERO_STORAGE_KEY) : null;
    return this.heroOptions.find((h) => h === saved) ?? 'video';
  }
}
