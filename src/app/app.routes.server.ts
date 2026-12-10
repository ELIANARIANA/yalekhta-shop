import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { ProductService } from './services/products';

export const serverRoutes: ServerRoute[] = [
  {
    // One prerendered page per product. When products move to a CMS, new products need a
    // rebuild, or this route should switch to RenderMode.Server.
    path: 'products/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return inject(ProductService)
        .products()
        .map((p) => ({ slug: p.slug }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
