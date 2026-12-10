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
      aspect-ratio: 1;
      overflow: hidden;
      border-radius: 10px;
      background: var(--color-surface);
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .placeholder {
      display: grid;
      place-items: center;
      height: 100%;
      background:
        radial-gradient(circle at 50% 45%, #e0a526 0 18%, transparent 19%),
        linear-gradient(135deg, #1f4e9c, #c8102e);
      color: #fff;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 1.1rem;
      font-weight: 700;
    }
    .placeholder span {
      margin-top: 55%;
      text-shadow: 0 1px 3px rgb(0 0 0 / 0.5);
    }
  `,
})
export class ProductImage {
  readonly src = input<string>();
  readonly alt = input.required<string>();
  readonly label = input('');
}
