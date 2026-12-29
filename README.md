# Techno Glazing Ltd website

A frontend-only business website built with React, Vite, TypeScript, Tailwind CSS, React Router, Framer Motion, GSAP and React Three Fiber. There is no backend, database or email sending.

## Install, run and build

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run typecheck` | TypeScript checks |
| `npm run build` | Type-check and production build into `dist/` |
| `npm run preview` | Serve the production build locally |

When you host `dist/`, send all unknown paths to `index.html` so that links such as `/services/construction` work when opened directly.

## Before launch

- [ ] Confirm both phone numbers, the email address and the WhatsApp number in `src/data/site.ts`. They were read from the company's Instagram posts.
- [ ] Add the business address and a Google Maps embed URL in the same file.
- [ ] Confirm the service list, and that quotations really are free.
- [ ] Replace the demonstration projects in `src/data/projects.ts`, then set `isSample: false` on each real one.
- [ ] Replace the placeholder reviews in `src/data/content.ts`, then set `isPlaceholder: false`.
- [ ] Have the Privacy Policy and Terms drafts reviewed (`src/pages/Legal.tsx`).
- [ ] Update the "illustrative" note in `src/components/layout/Footer.tsx`.
- [ ] Connect the two forms to a backend. Until then they only show a demo confirmation.

## Where to change things

| Change | File |
| --- | --- |
| Contact details, social links, map | `src/data/site.ts` |
| Services, benefits, FAQs | `src/data/services.ts` |
| Projects and categories | `src/data/projects.ts` |
| Process steps, reviews, gallery | `src/data/content.ts` |
| Walkthrough order and timing | `src/data/tour.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Photo list and alt text | `src/data/images.ts` |
| Colours, fonts, type sizes | `src/styles/index.css` |

### Adding a service

Add one entry to `src/data/services.ts`, using a new `slug`. The menus, home page, services page, footer and quote form pick it up automatically.

## Replacing project images

Each photograph is a pair: `<name>.webp` (about 1800px wide) and `<name>-sm.webp` (800px wide) in `public/images`.

- **To swap one picture:** save the new pair over the old one and update its alt text in `src/data/images.ts`.
- **To add a real project:** put its pairs in, for example, `public/images/projects/`, list each one in `src/data/images.ts` as `'projects/<name>'`, then use those keys for `image` and `gallery` in `src/data/projects.ts` and set `isSample: false`. That removes its "Demonstration" label.

## The walkthrough

The home page plays one journey through a house as you scroll: exterior and glazed entrance, living room, kitchen, bedroom and office. Scrolling is never locked and there is a "Skip walkthrough" button. Phones load every other frame. Reduced motion gets a single still.

The pictures are illustrative visualisations, not photographs of completed work.

| To change | Where |
| --- | --- |
| Scroll length | `WALK_LENGTH` in `src/components/animations/settings.ts` |
| How softly it follows the scroll | `WALK_SMOOTHING`, same file |
| Order, timing, push-ins and phone framing | `src/data/tour.ts` |
| The footage itself | replace the files in `reference/walkthrough`, then run `python tools/build-walkthrough.py` |

`reference/` is not committed to Git, so keep a copy of the source footage somewhere safe.

## Structure

```
src/
  assets/      logo paths
  components/  animations, cards, common, forms, layout, navigation, sections
  data/        all editable content
  hooks/  pages/  styles/  types/  utils/
public/
  images/      photographs
  media/       walkthrough frames and video
tools/          builds the walkthrough pictures
```

Image and 3D asset sources are listed in `docs/IMAGE-SOURCES.md`.
