import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, effect, inject, signal } from '@angular/core';

type DesignStyle = 'royal' | 'minimal' | 'festive';
const STORAGE_KEY = 'design-preview';

/**
 * TEMPORARY dev-only switch to compare design styles (src/styles-minimal.css, styles-festive.css).
 * Delete once a style is chosen. Not translated on purpose: it is never shown to customers.
 */
@Component({
  selector: 'app-style-preview',
  template: `
    <div class="switch" role="group" aria-label="Design preview">
      <span>Design</span>
      @for (s of styles; track s) {
        <button type="button" [class.active]="current() === s" (click)="current.set(s)">
          {{ s }}
        </button>
      }
    </div>
  `,
  styles: `
    .switch {
      position: fixed;
      bottom: 1rem;
      inset-inline-end: 1rem;
      z-index: 100;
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
  }

  private saved(): DesignStyle {
    const saved = this.isBrowser ? localStorage.getItem(STORAGE_KEY) : null;
    return this.styles.find((s) => s === saved) ?? 'royal';
  }
}
