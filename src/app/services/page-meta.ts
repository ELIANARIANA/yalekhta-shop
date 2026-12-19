import { effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const SITE_NAME = 'Yalekhta – Assyrian Wedding';

export interface PageMeta {
  /** Page name shown before the site name, e.g. the product name. */
  title: string;
  description: string;
}

/**
 * Sets the tab title, the Google description and the link-preview texts (Open Graph) of a page.
 * Call it in a component's constructor; signals read in `page` (such as the language) update it.
 * It also runs during prerendering, so link previews see it without JavaScript.
 */
export function usePageMeta(page: () => PageMeta): void {
  const titleService = inject(Title);
  const meta = inject(Meta);

  effect(() => {
    const { title, description } = page();
    titleService.setTitle(`${title} | ${SITE_NAME}`);
    meta.updateTag({ name: 'description', content: description });
    meta.updateTag({ property: 'og:title', content: title });
    meta.updateTag({ property: 'og:description', content: description });
    meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    meta.updateTag({ property: 'og:type', content: 'website' });
  });
}
