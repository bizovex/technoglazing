# Techno Glazing Ltd website

Phase 1: a frontend-only business website built with React, Vite, TypeScript and Tailwind CSS. There is no backend, database or email sending.

## Run it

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
- [ ] Replace the sample projects in `src/data/projects.ts`, then set `isSample: false` on each real one.
- [ ] Replace the placeholder reviews in `src/data/content.ts`, then set `isPlaceholder: false`.
- [ ] Review the service list, FAQs and other wording with the client.
- [ ] Have the Privacy Policy and Terms drafts reviewed (`src/pages/Legal.tsx`).
- [ ] Update the "Photography is illustrative" note in `src/components/layout/Footer.tsx`.
- [ ] Connect the two forms to a backend. Until then they only show a demo confirmation.

## Where to change things

| Change | File |
| --- | --- |
| Contact details, social links, map | `src/data/site.ts` |
| Services, benefits, FAQs | `src/data/services.ts` |
| Projects and categories | `src/data/projects.ts` |
| Process steps, reviews, home gallery | `src/data/content.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Photo list and alt text | `src/data/images.ts` |
| Colours, fonts, type sizes | `src/styles/index.css` |

### Replacing a photo

Save the new image as WebP over the existing pair in `public/images`: `<name>.webp` (about 1800px wide) and `<name>-sm.webp` (800px wide). Update its alt text in `src/data/images.ts`.

### Connecting the forms later

`src/pages/Quote.tsx` and `src/pages/Contact.tsx` each have one `onSubmit` handler. After `form.validate()` passes, send `form.values` (and `files` on the quote page) to the new endpoint, then replace `DemoNotice` with a real confirmation.

## The 3D walkthrough

- The lighting is baked into the model, so there are no real-time shadows or lights to calculate.
- It follows the page's normal scrolling. Scrolling is never locked, and a "Skip walkthrough" button is always available.
- Phones, tablets and devices without WebGL get a light image-based version. Visitors who prefer reduced motion get a still image.
- three.js is downloaded only on devices that run the 3D version.
- The camera route is in `src/components/three/cameraPath.ts`.

## Structure

```
src/
  assets/      logo paths
  components/  animations, cards, common, forms, layout, navigation, sections, three
  data/        all editable content
  hooks/  pages/  styles/  types/  utils/
public/
  images/      photographs
  media/       hero stills and walkthrough video
  models/      3D house, lightmaps and foliage
```

Image and 3D asset sources are listed in `docs/IMAGE-SOURCES.md`.
