# Design Infinity — Next.js source

Production source for the design in `Design Infinity Portfolio.dc.html`. App Router, TypeScript, CSS Modules, Lenis for smooth scroll. No UI framework.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Structure

```
src/
  app/
    layout.tsx              Fonts, providers, header/menu/footer/cursor/loader
    globals.css             Tokens (colours, easing, gutter), shared type + buttons, .reveal
    page.tsx                Home
    work/page.tsx           Work index (grid / index view)
    work/[slug]/page.tsx    Project: hero → facts → brief → plan → renders → photos → quote → next
    journal/page.tsx        Journal index
    journal/[slug]/page.tsx Article
    contact/page.tsx        Contact form + reused 3D room section
  components/
    site/        SiteProvider (menu, page-curtain transitions, intro state), TLink
    layout/      Header, MenuButton, MenuOverlay, Footer, Cursor, Loader, SmoothScroll
    home/        HeroCarousel, AcrossRooms, Proof, ProjectGrid, Reviews
    journal/     PostCard, JournalTeaser
    cta/         RoomCta + roomScene (CSS-3D room, scroll-driven)
    project/     ProjectGallery (plan, renders, photos, lightbox)
    contact/     ContactForm
    ui/          Media (image or placeholder), Reveal, CountUp
  data/          projects.ts, posts.ts, reviews.ts, site.ts  ← all copy lives here
  lib/           motion helpers, hooks (useFrame, useViewport…), scrollToY
```

## Content to fill

- **Photos**: put files in `public/projects/<slug>/` and set `cover`, `gallery[]`, `plan`, `renders[]` in `src/data/projects.ts`. Projects without `cover` show a "Photograph to come" frame everywhere (same fixed sizes, so layouts don't shift when photos arrive).
- **Founder**: `SITE.founder` in `src/data/site.ts`.
- **Reviews**: `src/data/reviews.ts` (replace with verbatim Google reviews).
- **Journal**: `src/data/posts.ts` contains sample articles — replace or swap for a CMS.
- **Enquiry form**: `ContactForm.submit` has a TODO for the real endpoint.

## Motion notes

- Hero carousel auto-advances every **2.7 s** (`HERO_MS` in `HeroCarousel.tsx`), pauses on hover, segmented progress doubles as navigation.
- Custom cursor reads `data-cursor="view|drag|next|prev|open"` on any element.
- `prefers-reduced-motion` disables smoothing, the intro loader, page curtains and reveal blur.
- `<RoomCta variant="contact">` is the same section as Home; its final button scrolls back to the form.
