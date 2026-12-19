# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Angular web shop and catalog for Assyrian Yalekhta, Kopalla and Kliele. "Tanztuch" is just the German word for a Yalekhta, not a separate category: it's the Yalekhta category's `subtitle` (shown small under the name and found by search). It's a catalog, not a store: no cart or checkout; customers inquire via Instagram DM. Routes: `''` → `Home`, `products` → `ProductList` (`?category=` filter), `products/:slug` → `ProductDetail`. The UI is in three languages (German default, English, Arabic with RTL).

## README.md

See @README.md for the project overview.

## Commands

- `npm start`: dev server at http://localhost:4200 (development configuration)
- `npm run build`: production build into `dist/yalekhta-shop/` (`browser/` + `server/`)
- `npm run watch`: development build in watch mode
- `npm run serve:ssr:yalekhta-shop`: serve the built SSR app with Express (port `PORT` or 4000)
- `npm test`: unit tests with Vitest (jsdom), through `@angular/build:unit-test`
- Single spec file: `npx ng test --include src/app/services/language.spec.ts`
- Formatting: Prettier (`.prettierrc`: printWidth 100, single quotes, Angular parser for HTML), e.g. `npx prettier --write src`. There is no lint setup.

## Architecture

- **Angular 22, standalone components, signals, zoneless defaults.** Components declare `imports` directly, and there are no NgModules. File naming follows the new style, without type suffixes: `home/home.ts` exports class `Home` and `services/language.ts` exports `LanguageService`.
- **SSR + prerendering.** `angular.json` uses `outputMode: "server"`. The browser entry is `src/main.ts` with `app.config.ts` (router + client hydration). The server entry is `src/main.server.ts` with `app.config.server.ts`, which merges the base config. `app.routes.server.ts` prerenders every route (`'**'` → `RenderMode.Prerender`). `src/server.ts` is the Express server; add any API endpoints there.
- **SSR-safe code is required.** Do not touch `window` or `localStorage` directly in components or services. Inject `DOCUMENT` and guard browser-only APIs with `isPlatformBrowser(inject(PLATFORM_ID))`, as `ThemeService` does.
- **Theming** (`services/theme.ts`): a signal holds `'light' | 'dark'`, and an effect writes `data-theme` on `<html>`. Only `toggle()` saves to `localStorage['theme']`; users who never toggle keep following their OS setting. An inline script in `src/index.html` applies the saved or system theme (and saved language `lang`/`dir`) before Angular boots, so the page doesn't flash. Keep it in sync with `ThemeService` and `LanguageService` (same storage keys and values). Colors are CSS custom properties in `src/styles.css` (`:root` and `:root[data-theme='dark']`). Use the `--color-*` tokens rather than hard-coded colors.
- **i18n** (`services/language.ts`): a homemade approach, not `@angular/localize`. A `TRANSLATIONS` record for each `AppLang` (`de | en | ar`) is exposed as the computed signal `texts()`. `setLanguage()` saves the choice to `localStorage['lang']`, which is restored at startup. An effect sets `<html lang>` and `dir="rtl"` for Arabic, so layouts should use logical CSS properties (`margin-inline-start` and so on) to work in RTL. Add new UI strings, including `aria-label`s, to all three languages. Brand and product names stay untranslated. Templates read them as `langService.texts()['key']`: bracket access is required because `noPropertyAccessFromIndexSignature` is on.
- Component style budget: 4kB warning, 8kB error per component (production build). Initial bundle: 500kB warning, 1MB error.
- **Logo** (`logo/logo.ts`): a temporary inline-SVG text logo (simplified Assyrian flag sun + "Yalekhta"), inline so it follows light/dark mode. Replace it when a real logo exists.
- **Products:** the model and categories live in `models/product.ts`, and data in `data/products.ts` (the sister's real products; `price: null` = "price on request", empty `images` = styled placeholder). Pages read products **only** through `ProductService` (`services/products.ts`), because a headless CMS will replace the local data later and only that service should change then. Product names and descriptions are `Localized` (`Record<AppLang, string>`): render them with `lang.pick(...)` and prices with `lang.price(...)`.
- **Product photos:** originals (Instagram screenshots from WhatsApp) go in `media-original/`, which is git-ignored. Web copies live in `public/products/` as 800×1000 WebP: the bottom ~140px (Instagram's buttons) cropped off, trimmed to 4:5. Keep the sister's `@yalekhta.assyrian.wedding` watermark. Every photo also has a `-large.webp` copy (1200×1500) for the full-screen zoom on the product page (`photo-viewer/photo-viewer.ts`, a native `<dialog>`; `ProductService.largeImage()` maps `x.webp` to `x-large.webp`). Category tiles on the home page show `ProductService.coverImage()` (the first product photo of that category). Hero video: `public/videos/hero-yalekhta.mp4`, cut with ffmpeg from one of her Instagram videos (14 s, silent, H.264, 576×720 cropped below Instagram's top overlay, ~1.2 MB). It only shows in the Minimal design, over the first featured product's photo, and is hidden under `prefers-reduced-motion`.
- **Page titles:** every routed component calls `usePageMeta()` (`services/page-meta.ts`) in its constructor to set the translated tab title, description and Open Graph texts. `og:image` is still missing: it needs an absolute URL, so add it once the domain is known.
- **Route inputs:** `withComponentInputBinding()` is on, so route params (`:slug`) and query params (`?category=`) arrive as component `input()`s.
- **Prerendering products:** `app.routes.server.ts` prerenders one page per product via `getPrerenderParams` (from `ProductService`). Once products come from a CMS, new products need a rebuild, or the route should switch to `RenderMode.Server`.
- **Design ("Royal Assyrian"):** royal blue, gold and ivory tokens in `src/styles.css` (`--color-gold` is for decoration, large text and button backgrounds only; it's too light for small text on ivory). Headings use `--font-display` (system serif stack). No Google Fonts: loading them from Google's CDN is a GDPR problem in Germany, so self-host any web font. Never use `letter-spacing` on Arabic; a global `:root[lang='ar']` rule resets it, because it tears connected letters apart.
- **Shared styles:** `.page`, `.section-title`, `.product-grid`, `.button` (variants `.gold`, `.secondary`, `.light`) and the `.reveal` motion classes are global (in `src/styles.css`), because several components use them.
- **Motion:** add `appReveal` (`reveal/reveal.ts`, optional `[revealDelay]` in ms for staggering) to fade an element in on scroll. It only hides elements that start below the fold, so the server-rendered page never flashes. All animation is switched off under `prefers-reduced-motion`. Add `.zoom` to a link to zoom the `app-product-image` inside it on hover.
- **TEMPORARY design comparison:** `src/styles-minimal.css` and `src/styles-festive.css` (applied when `<html data-style="minimal|festive">`) and the dev-only `style-preview` switch let the user compare the designs. "Minimal" is the default (the user's pick for launch, set on `<html>` in `src/index.html`); the sister makes the final choice after Christmas, so keep "Royal" (no `data-style`, the base in `styles.css`) and "Festive" until then. For Minimal it also toggles the hero between video and photo (`<html data-hero="photo">`, saved in `localStorage['hero-preview']`); keep only the chosen one. Once they choose, fold the winner into `styles.css` if it isn't Royal, then remove both preview files, their `angular.json` entries, the switch and (unless Minimal wins) the `.hero-visual` element in `home.html`.
- **Orders** go through the Instagram DMs (`INSTAGRAM_URL` in `shop-info.ts`). Instagram can't pre-fill a message; copying one to the clipboard was tried and dropped, because customers wouldn't know to paste it. Planned for later: a WhatsApp button, where `https://wa.me/<number>?text=...` can pre-fill the product name and link.
