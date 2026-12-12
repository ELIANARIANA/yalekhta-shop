import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { LanguageService } from '../services/language';

/** How much a tap on the open photo zooms in. */
const ZOOM = 2.5;

/**
 * Full-screen photo viewer (a native modal <dialog>: Esc, focus and backdrop come for free).
 * Tap the photo to zoom in at that point, then scroll or drag to look around; tap again to zoom out.
 * Only opened by a click, so nothing here runs during server rendering.
 */
@Component({
  selector: 'app-photo-viewer',
  template: `
    <dialog #dialog (close)="resetZoom()">
      <button
        type="button"
        class="close"
        (click)="dialog.close()"
        [attr.aria-label]="lang.texts()['closePhoto']"
      >
        ×
      </button>
      <!-- dir="ltr": the scroll maths below assume left-to-right scrolling, also in Arabic. -->
      <div class="stage" #stage dir="ltr" (click)="closeOnBackdrop($event)">
        <img
          #img
          [src]="src()"
          [alt]="alt()"
          [class.zoomed]="zoomed()"
          (click)="toggleZoom($event)"
        />
      </div>
      @if (!zoomed()) {
        <p class="hint">{{ lang.texts()['zoomHint'] }}</p>
      }
    </dialog>
  `,
  styles: `
    dialog {
      width: 100vw;
      height: 100dvh;
      max-width: none;
      max-height: none;
      margin: 0;
      padding: 0;
      border: 0;
      background: rgb(8 10 20 / 0.95);
      color: #fff;
    }
    dialog::backdrop {
      background: transparent;
    }
    .stage {
      display: flex;
      width: 100%;
      height: 100%;
      overflow: auto;
      overscroll-behavior: contain;
    }
    img {
      /* margin: auto centres the photo, and unlike place-items keeps a zoomed photo fully scrollable. */
      margin: auto;
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      cursor: zoom-in;
    }
    img.zoomed {
      cursor: zoom-out;
    }
    .close {
      position: fixed;
      top: 0.75rem;
      inset-inline-end: 0.75rem;
      z-index: 1;
      width: 2.75rem;
      height: 2.75rem;
      border: 0;
      border-radius: 50%;
      /* Dark, so it stays visible over white photos when zoomed in. */
      background: rgb(0 0 0 / 0.6);
      color: #fff;
      font-size: 1.75rem;
      line-height: 1;
      cursor: pointer;
    }
    .close:hover {
      background: rgb(0 0 0 / 0.8);
    }
    .hint {
      position: fixed;
      bottom: 1rem;
      left: 50%;
      margin: 0;
      padding: 0.4rem 0.9rem;
      border-radius: 999px;
      background: rgb(0 0 0 / 0.55);
      font-size: 0.85rem;
      transform: translateX(-50%);
      pointer-events: none;
    }
  `,
})
export class PhotoViewer {
  protected readonly lang = inject(LanguageService);

  readonly src = input<string>();
  readonly alt = input('');

  protected readonly zoomed = signal(false);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly img = viewChild.required<ElementRef<HTMLImageElement>>('img');

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  protected toggleZoom(event: MouseEvent): void {
    event.stopPropagation();
    if (this.zoomed()) {
      this.resetZoom();
      return;
    }
    const img = this.img().nativeElement;
    const stage = this.stage().nativeElement;
    const box = img.getBoundingClientRect();
    // Where on the photo the user tapped, as a fraction of its size.
    const fx = (event.clientX - box.left) / box.width;
    const fy = (event.clientY - box.top) / box.height;

    img.style.maxWidth = 'none';
    img.style.maxHeight = 'none';
    img.style.width = `${box.width * ZOOM}px`;
    this.zoomed.set(true);

    // Scroll so that the tapped point stays under the finger or cursor.
    const stageBox = stage.getBoundingClientRect();
    stage.scrollLeft = fx * box.width * ZOOM - (event.clientX - stageBox.left);
    stage.scrollTop = fy * box.height * ZOOM - (event.clientY - stageBox.top);
  }

  protected resetZoom(): void {
    const img = this.img().nativeElement;
    img.style.maxWidth = '';
    img.style.maxHeight = '';
    img.style.width = '';
    this.zoomed.set(false);
  }

  /** A tap next to the photo (on the dark area) closes the viewer. */
  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.dialog().nativeElement.close();
    }
  }
}
