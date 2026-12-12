import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Fades and slides an element in when it scrolls into view (styles: `.reveal` in styles.css).
 * Runs in the browser only. Elements already on screen at load are left alone, so the
 * server-rendered page never flashes. Reduced-motion users see everything at once (CSS).
 */
@Directive({
  selector: '[appReveal]',
})
export class Reveal {
  /** Delay in ms, for a staggered "one after another" effect in lists. */
  readonly revealDelay = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') {
        return;
      }
      if (el.getBoundingClientRect().top < window.innerHeight) {
        return; // Already visible: don't hide it.
      }

      el.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);
      el.classList.add('reveal');

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            el.classList.add('is-visible');
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -10% 0px' },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
