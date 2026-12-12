import { Component, input } from '@angular/core';

/** A product photo, or a styled placeholder (with the category name) while there is none. */
@Component({
  selector: 'app-product-image',
  template: `
    @if (src(); as src) {
      <img [src]="src" [alt]="alt()" loading="lazy" />
    } @else {
      <div class="placeholder" role="img" [attr.aria-label]="alt()">
        <span>{{ label() }}</span>
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border-radius: 14px;
      background: var(--color-surface);
    }
    img,
    .placeholder {
      width: 100%;
      height: 100%;
      transition: transform 0.6s var(--ease-out);
    }
    img {
      object-fit: cover;
    }
    /* Parents zoom the image on hover by setting .zoom on an ancestor. */
    :host-context(.zoom:hover) img,
    :host-context(.zoom:hover) .placeholder {
      transform: scale(1.06);
    }
    .placeholder {
      display: grid;
      place-items: center;
      align-content: center;
      gap: 1rem;
      background-color: var(--color-deep);
      background-image:
        radial-gradient(circle at 50% 42%, rgb(212 166 74 / 0.35), transparent 45%),
        var(--pattern-stars);
      color: var(--color-gold);
      font-family: var(--font-display);
      font-size: 1.35rem;
      letter-spacing: 0.04em;
    }
    .placeholder::before {
      content: '✦';
      font-size: 2.5rem;
    }
  `,
})
export class ProductImage {
  readonly src = input<string>();
  readonly alt = input.required<string>();
  readonly label = input('');
}
