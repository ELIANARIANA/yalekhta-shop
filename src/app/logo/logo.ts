import { Component } from '@angular/core';

/**
 * Temporary text logo until a real one exists. The mark is a simplified Assyrian flag sun
 * (gold disc, white four-pointed star, blue and red rays). The name uses currentColor,
 * so it follows light/dark mode.
 */
@Component({
  selector: 'app-logo',
  template: `
    <svg class="mark" viewBox="0 0 40 40" aria-hidden="true">
      <g stroke-width="3" stroke-linecap="round">
        <path d="M20 2v6M20 32v6M2 20h6M32 20h6" stroke="#1f4e9c" />
        <path d="M7 7l4 4M29 29l4 4M33 7l-4 4M11 29l-4 4" stroke="#c8102e" />
      </g>
      <circle cx="20" cy="20" r="10" fill="#e0a526" />
      <path d="M20 12l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffffff" />
    </svg>
    <span class="name">
      <span class="title">Yalekhta</span>
      <span class="tagline">Assyrian Wedding</span>
    </span>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      color: var(--color-text);
    }
    .mark {
      width: 40px;
      height: 40px;
      flex-shrink: 0;
    }
    .name {
      display: flex;
      flex-direction: column;
      line-height: 1.1;
    }
    .title {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--color-accent);
    }
    .tagline {
      font-size: 0.7rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--color-muted);
    }
  `,
})
export class Logo {}
