# Circular Economy — Landing page

Conversion landing page for a B2B marketplace where manufacturing and
construction companies sell or trade surplus material with other businesses in
their area.

**[View the live demo →](https://santiagocastro1506.github.io/Landing-Page-Test2/)**

> **Demonstration project.** The company does not exist, nor does the network,
> nor the figures. The businesses and testimonials are fictional, and the form
> neither sends nor stores any data. This is a UI design and implementation
> exercise.

## Stack

| Piece | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (tokens as CSS variables) |
| Components | shadcn/ui — `radix-nova` style, on Radix UI |
| Icons | Lucide |
| Typography | Geist (UI) · Instrument Serif (display) |
| Hosting | GitHub Pages via GitHub Actions |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into ./out
npx eslint .       # lint
npx tsc --noEmit   # types
```

## Structure

```
src/
├── app/
│   ├── globals.css          Design tokens, layers and motion utilities
│   ├── icon.svg             Brand mark as favicon
│   ├── layout.tsx           Fonts, metadata, Toaster
│   └── page.tsx             Section composition
├── components/
│   ├── brand/               Brand mark and company wordmarks
│   ├── layout/              Demo banner, header and footer
│   ├── sections/            Hero, Benefits, Social proof, FAQ, Final CTA
│   ├── shared/              Reveal, SectionHeading, EarlyAccessForm
│   └── ui/                  shadcn/ui components
└── lib/
    ├── content.ts           All copy and page data
    └── utils.ts             `cn` helper
```

Copy lives apart from layout in `lib/content.ts`, so it can be reviewed,
translated or moved to a CMS without touching a component.

## Design decisions

**Palette.** Warm paper, deep pine and clay, defined in `oklch` and deliberately
desaturated. Shadows are multi-layer and tinted green, never pure black — black
over warm paper reads as dirt.

**Style.** *Soft UI Evolution* rather than true neumorphism, which fails AA
contrast and has no workable dark mode.

**Dark mode.** Tokens are complete under `.dark`, but there is no toggle in the
UI. Adding the `dark` class to `<html>` switches the whole page.

## Motion

One rhythm across the product, defined in `globals.css`:

- `--ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1)` for entrances and presses.
- **Nothing above the fold animates.** The headline is the LCP element, and
  animating it delays its paint for no benefit to the person who came to read it.
- Scroll reveals are enter-only, and the observer disconnects after the first
  intersection.
- Hover states that move are gated behind
  `@media (hover: hover) and (pointer: fine)` — on touch, `:hover` fires on tap
  and would leave cards stuck in the lifted state.
- `prefers-reduced-motion` keeps opacity transitions and drops positional ones.

## Accessibility

- Contrast verified: secondary text sits at `L 0.478` to clear 4.5:1 against the
  paper background.
- Touch targets of at least 44px throughout the navigation.
- Skip link, `focus-visible` on every interactive element, and a sequential
  heading hierarchy.
- Form errors use `role="alert"` and return focus to the offending field.

## The form

`components/shared/early-access-form.tsx` **has no backend**: latency is faked
with a `setTimeout`, and the integration point is marked in that file.

Validation is real, and includes rejecting personal domains (Gmail, Hotmail and
similar), a common filter in B2B signup. Trying the demo with a personal address
shows that error state instead of the success state — that is intentional.

## Deployment

`.github/workflows/deploy.yml` builds the static export and publishes it to
GitHub Pages on every push to `main`. To enable it the first time:
**Settings → Pages → Source: GitHub Actions**.

Next inlines the path prefix into the bundle at build time, so the workflow
passes `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` from the Pages
configuration itself. Locally, and on any root-domain host, both stay empty and
the site works unchanged.

## License

MIT — see [LICENSE](LICENSE).
