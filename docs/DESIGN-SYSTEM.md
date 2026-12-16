# Royal Capital — Design System

Swiss institutional minimalism, understated luxury, classic financial editorial.
Light-dominant, with midnight navy and obsidian bands used strategically, and antique gold used sparingly.

Source of truth: [`src/styles/tokens.css`](../src/styles/tokens.css) (raw tokens) and
[`src/app/globals.css`](../src/app/globals.css) (semantic, tone-aware tokens). Never hardcode hex values in components.

---

## 1. Palette

| Token               | Hex       | Tailwind    | Role                                                     |
| ------------------- | --------- | ----------- | -------------------------------------------------------- |
| `--color-navy`      | `#091B33` | `navy`      | Primary text, primary surfaces, primary buttons on light |
| `--color-obsidian`  | `#06070B` | `obsidian`  | Deepest surfaces (footer, closing bands)                 |
| `--color-gold`      | `#A18A50` | `gold`      | Accent on dark; large heading emphasis on light          |
| `--color-porcelain` | `#EEF1F6` | `porcelain` | Quiet panel fills                                        |
| `--color-pearl`     | `#F8F9FD` | `pearl`     | Alternate light sections                                 |
| `--color-slate`     | `#68717E` | `slate`     | Secondary text on white / pearl                          |
| `--color-silver`    | `#D8DDE5` | `silver`    | Hairlines and borders                                    |
| `--color-white`     | `#FFFFFF` | `white`     | Default surface                                          |

Supporting tokens: `text-primary` `#091B33`, `text-secondary` `#68717E`, `text-on-dark` `#B5BEC9`,
`border-light` `#D8DDE5`, `border-dark` `rgba(255,255,255,0.10)`.

Accessibility tones (added in MB-01):

| Token                | Hex       | Why                                                                                                                                     |
| -------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `--color-gold-deep`  | `#7A6638` | Antique gold is only 3.35:1 on white, so small gold text on light surfaces uses gold-deep (5.55:1 white · 5.27 pearl · 4.90 porcelain). |
| `--color-slate-deep` | `#5B6470` | Slate is 4.36:1 on porcelain; use slate-deep (5.30:1) for muted text on porcelain panels.                                               |

Tailwind's default colour palette is **reset**: only brand colours generate utilities.
There is no bright yellow or metallic gold in the system.

### Measured contrast (WCAG 2.x)

| Foreground → Background               | Ratio              | Use                                                                           |
| ------------------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| navy → white / pearl / porcelain      | 17.3 / 16.4 / 15.3 | All text                                                                      |
| slate → white / pearl                 | 4.94 / 4.69        | Body & small text                                                             |
| slate → porcelain                     | 4.36               | ✗ small text → use slate-deep                                                 |
| gold → white / pearl                  | 3.35 / 3.19        | Large text only (≥ 24px, or ≥ 18.66px bold)                                   |
| gold → porcelain                      | 2.95               | ✗ → the porcelain display accent is gold blended 12% toward gold-deep (≥ 3:1) |
| gold → navy / obsidian                | 5.15 / 6.01        | All text                                                                      |
| gold-deep → white / pearl / porcelain | 5.55 / 5.27 / 4.90 | All text                                                                      |
| text-on-dark → navy / obsidian        | 9.19 / 10.71       | All text                                                                      |

### Tone-aware semantic tokens

Every `Section` sets `data-tone="light | pearl | navy | dark"`. Inside it, these utilities adapt automatically:

| Utility                                | Light / Pearl               | Navy / Dark             |
| -------------------------------------- | --------------------------- | ----------------------- |
| `text-fg`                              | navy                        | white                   |
| `text-fg-muted`                        | slate                       | text-on-dark            |
| `text-accent` (small text, labels)     | gold-deep                   | gold                    |
| `text-accent-display` (large emphasis) | gold                        | gold                    |
| `border-line`                          | silver                      | white 10%               |
| `border-line-strong`                   | navy 28%                    | white 24%               |
| Focus ring                             | gold-deep                   | gold                    |
| Primary button                         | navy → obsidian on hover    | gold → pearl on hover   |
| Outline button                         | navy 32% border → navy fill | white 28% border → gold |

A fifth tone, `porcelain`, is used by the sticky header and the mobile menu: navy text, `slate-deep` muted text
(slate is only 4.36:1 on porcelain), and gold-deep accents.

Components should use these semantic utilities, not raw colours, so they work on any surface with no "dark" prop.

---

## 2. Typography

- **Playfair Display** (`font-serif`): headings, editorial titles, italic emphasis. Weight 400; headings are never bold.
- **Inter** (`font-sans`): body, navigation, labels, buttons.
- Loaded via `next/font/google` (self-hosted at build time, `display: swap`, CSS variables `--font-playfair`, `--font-inter`).

| Utility                          | Size (375 → ≥1440px) | Line height | Tracking                           |
| -------------------------------- | -------------------- | ----------- | ---------------------------------- |
| `text-hero` (homepage hero only) | 44 → ~89px, 96px max | 1.07        | -0.022em                           |
| `text-display`                   | 44 → 84px            | 1.04        | -0.02em                            |
| `text-h1`                        | 38 → 66px            | 1.06        | -0.018em                           |
| `text-h2`                        | 32 → 50px            | 1.10        | -0.015em                           |
| `text-h3`                        | 24 → 32px            | 1.20        | -0.01em                            |
| `text-h4`                        | 20 → 24px            | 1.30        | —                                  |
| `text-body-lg`                   | 16 → 18px            | 1.70        | —                                  |
| `text-body`                      | 15 → 16px            | 1.70        | —                                  |
| `text-small`                     | 13 → 14px            | 1.60        | —                                  |
| `text-micro`                     | 10 → 11px            | 1.40        | `tracking-micro` 0.24em, uppercase |

All sizes use `clamp()`. Headings use `text-wrap: balance`; paragraphs `text-wrap: pretty`.

**Gold italic emphasis:** wrap words in `<em>` inside `EditorialHeading`:

```tsx
<EditorialHeading as="h2" size="h2">
  Capital, held with <em>patience</em>
</EditorialHeading>
```

The emphasis uses antique gold at display–h3 sizes and switches to gold-deep at `h4`, which is below the large-text threshold.

Keep body copy to a measure of about 60–70 characters (`max-w-[62ch]`–`[68ch]`).

---

## 3. Layout & spacing

| Token                 | Value                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------- |
| `--container-default` | 1240px content width                                                                  |
| `--container-wide`    | 1440px                                                                                |
| `--container-narrow`  | 760px (editorial)                                                                     |
| `--gutter`            | 20px (<640) · 24px (≥640) · 32px (≥768) · 48px (≥1024) · 64px (≥1280)                 |
| `--section-y`         | `clamp(3.5rem, 2rem + 6vw, 7.5rem)` → 56px @375 · 78px @768 · 118px @1440 · 120px max |
| `--grid-gap`          | 20 → 24 → 32px                                                                        |
| `--grid-gap-lg`       | 32 → 40 → 48px                                                                        |

Container widths are **content** widths; gutters are added outside them, so text never touches the viewport edge.

**Grid:** 4 columns (mobile) → 8 (≥768) → 12 (≥1024). Use `<ResponsiveGrid cols={12}>` and place children with
`col-span-*` / `col-start-*`. Presets `cols={2|3|4}` collapse to 1 column on mobile.

**Spacing scale:** Tailwind's default 4px scale (`gap-4`, `mt-8`, `p-6`…). Prefer 4 / 6 / 8 / 10 / 14 / 16 / 20 steps.

**Overflow:** `body` uses `overflow-x: clip`; grid children get `min-w-0`. Verified with no horizontal overflow at 375 / 768 / 1024 / 1440 / 1920.

**Shape:** rectangular. Radius is `0`, `rounded-xs` (1px) or `rounded-sm` (2px) only. Use thin 1px borders.
Use shadows sparingly: `shadow-hairline` and `shadow-soft` only. No glassmorphism, gradients-as-decoration or neon effects.

---

## 4. Components (`src/components/ui`)

| Component          | Props                                                                         | Notes                                                                                          |
| ------------------ | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `Container`        | `size: default \| wide \| narrow`, `as`                                       | Centred, gutter-padded.                                                                        |
| `Section`          | `tone: light \| pearl \| navy \| dark`, `spacing: default \| compact \| none` | Sets `data-tone`. Add `aria-labelledby` pointing to its heading.                               |
| `SectionLabel`     | `index?`                                                                      | Micro uppercase eyebrow with a 40px leading rule, coloured with `text-accent`.                 |
| `EditorialHeading` | `as: h1–h6 \| p`, `size: display \| h1–h4`                                    | Level (semantics) and size (visual) are independent. `<em>` gives gold italic.                 |
| `Button`           | `variant: primary \| outline \| text`, `arrow?`, `href?`                      | `<Link>` with `href`, otherwise `<button type="button">`. 48px min height (44px for text).     |
| `TextLink`         | `href`, `external?`                                                           | Inline underline link. `external` adds `target=_blank`, `rel`, an icon and screen-reader text. |
| `Divider`          | `variant: line \| strong \| accent`                                           | Decorative (`aria-hidden`) by default.                                                         |
| `ResponsiveGrid`   | `cols: 1 \| 2 \| 3 \| 4 \| 12`, `gap: none \| default \| loose`, `as`         |                                                                                                |

Conventions:

- Server Components by default; only `src/components/animation/*` and `src/hooks/*` are client modules.
- Merge class names with `cn()` (`src/lib/cn.ts`). Variant classes are static strings so Tailwind can detect them.
- Icons come from `lucide-react` at `strokeWidth` 1.25–1.5 and are `aria-hidden`.
- Brand names, contact details and legal data come only from `src/config/company.ts`.
- One `h1` per page. Visual-only heading specimens use `as="p"`.

---

### Layout components (`src/components/layout`), from MB-02R

| Component                         | Notes                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Header`                          | Fixed, so it takes no space in the flow and never shifts layout. On routes in `overlayHeaderRoutes` it is transparent (navy tone) over the hero and turns porcelain after 24px of scroll, with a 300ms cross-fade. Elsewhere it is porcelain throughout. It owns the mobile-menu state: Escape, `inert` background and scroll lock. Height is `--header-h`: 68px below 1024px, 84px from 1024px. |
| `BrandMark`                       | The company logo, linking home. Two versions in `public/brand` (`logo-on-light`, `logo-on-dark`) share one canvas; the surrounding `data-tone` selects one through `--logo-on-light` / `--logo-on-dark`.                                                                                                                                                                                         |
| `DesktopNavigation`               | Shown from 1280px (`xl`). Compact uppercase items with a gold underline on hover and a persistent underline for the active page. Investments and Services open a disclosure dropdown (button + list), not a mega menu.                                                                                                                                                                           |
| `MobileNavigation` / `MenuToggle` | Below 1280px. A full-height porcelain panel with a staggered entrance (Motion, `reducedMotion="user"`) and expandable Investments/Services groups. It closes after navigation and when the screen widens to the desktop layout.                                                                                                                                                                  |

**Link availability:** `isRouteAvailable()` in `src/config/navigation.ts` is the single switch. Links to routes not
yet built render as non-interactive `aria-disabled` items labelled "in development" for screen readers, so there are
no broken links. `Button` applies this automatically to any `href`. Add a path to `availableRoutes` in the same change
that builds its page.

## 5. Animation

Architecture (`src/components/animation`):

- `gsap.ts`: the only GSAP import point. Registers `ScrollTrigger` and `useGSAP` once, client-side only.
- `SmoothScroll`: Lenis, driven by `gsap.ticker`, calling `ScrollTrigger.update` on scroll. It is **not created**
  under `prefers-reduced-motion: reduce`, which leaves native scrolling.
- `Reveal`: fade-and-rise (opacity and transform only, 24px default, 0.9s, `power3.out`). It plays once at 88% of the viewport.
  `stagger` reveals direct children 80ms apart. Cleanup is handled by `useGSAP` and `gsap.matchMedia().revert()`.

Flash and no-JS safety: an inline script adds `html.js` before paint. Reveal targets are pre-hidden **only** under
`.js` and `prefers-reduced-motion: no-preference`, so without JS, or with reduced motion, content is always visible.

- `HeroEntrance` (homepage): a single ~1.5s timeline in this order: header, eyebrow rule, headline lines (staggered,
  20px), copy, CTAs, strip, with the artwork easing in underneath. Targets are pre-hidden by `[data-hero-anim]` /
  `[data-header-intro]` only under `.js` + motion allowed, and a CSS failsafe reveals them after 2.5s if the script
  never runs. The timeline is built paused and starts two frames after mount. It is marked played only on completion,
  so Strict Mode and interrupted mounts don't skip it.
- `HeroParallax`: pointer-responsive depth of at most 10px, using `gsap.quickTo` interpolation, on fine-pointer
  devices only and disabled under reduced motion. It doesn't move at all while the pointer is idle.
- Scroll utilities (`animation/scroll.ts`): `lockScroll()` / `unlockScroll()` stop and start Lenis and set
  `html[data-scroll-locked]`. `scrollToElement()` scrolls to a target offset by the sticky header, then moves focus
  to it. `SmoothScroll` routes same-page hash links (`#id`, `/#id`) through it.
- `SectionFx` (from MB-03): use one per section, as `<SectionFx targetId={id} />`. Children opt in declaratively:

  | `data-fx`  | Effect                                                                                                                      |
  | ---------- | --------------------------------------------------------------------------------------------------------------------------- |
  | `reveal`   | Fade and rise 18px, 0.8s                                                                                                    |
  | `stagger`  | Reveal direct children, 70ms apart                                                                                          |
  | `heading`  | SplitText line-mask rise (re-splits on resize)                                                                              |
  | `rule`     | Gold line draws from the left                                                                                               |
  | `image`    | Clip-path wipe (`data-fx-dir`: `up` default, `down`, `left`, `right`), with a `[data-fx-zoom]` child settling from 1.1 to 1 |
  | `parallax` | Scrubbed drift of ±`data-fx-speed` px (default 24)                                                                          |
  | `frame`    | Offset frame slides into place                                                                                              |

  `data-fx-delay` adds seconds. `image` sets its own clip-path, so an element's static shape (a stepped `clip-path:
polygon(…)`) must live on a **wrapper**, with the mask on the inner layer. Targets are pre-hidden only under `.js` with motion allowed, and a 4s CSS failsafe
  reveals them. Don't put Tailwind `translate-*` on a GSAP-moved element: GSAP folds the `translate` property into
  its own transform, so the offset is lost. Use inset offsets instead.

- `HeroScroll`: a scrubbed hero exit (the content rises and fades, the depth layer drifts, the strip fades).
- Header: a gold reading-progress line, and a scroll spy (`NavItem.sectionIds`) that marks the nav item for the
  section in view.

Guidelines:

- Motion is understated and purposeful. Reveal section intros and groups, not every element.
- Animate only `opacity` and `transform`, never layout properties.
- Use durations around 0.6–1.0s for reveals and 200–350ms for hovers (`--duration-fast` / `--duration-base`, `ease-editorial`).
- Reduced motion removes GSAP reveals, removes Lenis and neutralises CSS transitions globally.
- `motion` (Motion for React) handles state-driven UI, currently the mobile menu, loaded via `LazyMotion` +
  `domAnimation`. Use GSAP for scroll-driven work and Motion for state-driven UI. Don't animate the same element with both.

---

## 6. Responsive rules

| Breakpoint   | Width    | Tailwind |
| ------------ | -------- | -------- |
| Mobile       | < 640px  | (base)   |
| Large mobile | ≥ 640px  | `sm`     |
| Tablet       | ≥ 768px  | `md`     |
| Laptop       | ≥ 1024px | `lg`     |
| Desktop      | ≥ 1280px | `xl`     |
| Wide         | ≥ 1536px | `2xl`    |

- Design mobile-first; verify at 375, 768, 1024, 1440 and 1920.
- Type, gutters and section spacing scale fluidly, so avoid per-breakpoint font sizes.
- Touch targets are at least 44px.
- Never set fixed widths wider than the viewport. Let content columns span full width below `lg`.

---

## 7. Accessibility checklist

- A skip link is the first focusable element and targets `#main-content`.
- Use semantic landmarks: `main`, a `section` with `aria-labelledby`, and later `header` / `nav` / `footer`.
- `:focus-visible` shows a 2px ring offset by 3px, coloured per tone.
- Colour pairs must appear in the measured-contrast table above.
- Mark decorative rules and icons `aria-hidden`. External links announce "opens in a new tab".

---

## 8. Art direction (MB-05R): for the homepage and future internal pages

The site should read as a bespoke editorial publication, not a corporate template. Every section gets its own
composition; the palette, type and motion vocabulary keep them as one brand.

### Composition principles

- **Asymmetry first.** Use 12-column splits such as 4/8, 5/7 or 7/2/3, not 6/6. Offset one element vertically (a
  lower mission panel, a staggered second column) rather than aligning everything to the top edge.
- **Integrate text and photography.** Captions and panels share an edge with the photograph or cut into it, rather
  than floating as separate cards.
- **Vary density.** Follow a dense directory or register with an open photographic moment. Avoid runs of uniform
  cards. One feature or navy cell in a grid is enough to set the rhythm.
- **Compact luxury.** Use `spacing="compact"` for secondary sections, and keep sections within about 1.5 viewports
  on desktop. Leave no empty columns. Where one column runs short, give it a purpose: a photograph, guidance or
  pending-state rows.

### Architectural devices (use selectively)

| Device            | How                                                                                                                                             | Used in                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Stepped boundary  | `clip-path: polygon(…)` on a wrapper, with a gold hairline tracing the steps (SVG `polyline`, `vector-effect: non-scaling-stroke`)              | Hero photo, partnerships notch, services frame, enquiry inset |
| Cut-out caption   | A panel in the **section ground colour** overlapping the photo edge (obsidian on dark, pearl on light)                                          | Sector cards, services preview                                |
| Corner bracket    | A 1px gold L (`border-t border-l`) offset 12px outside a photograph                                                                             | Partnerships, purpose strip, services                         |
| Mosaic            | One dominant portrait, a slender detail and a landscape inset with a ground-coloured border, revealed in sequence (delays of 0, 0.25 and 0.45s) | Overview                                                      |
| Narrow strip      | A 1:2 or 3:5 photograph bridging two panels, or the edge of a content panel                                                                     | Purpose, approach stages, values                              |
| Watermark numeral | Oversized serif italic through `before:content-[attr(data-x)]` at 4–6% opacity, optionally with `data-fx="parallax"`                            | Vision and mission (I, II), approach stages                   |
| Raised panel      | A navy block with a negative top margin stepping into the previous section                                                                      | Footer brand panel                                            |

Rounded corners stay limited to circular icon buttons (for example, gallery controls). Panels and photographs keep
square corners.

### Interaction patterns

- **Horizontal gallery** (`SectorGallery`): native scroll-snap, so swipe, trackpad and keyboard all work. The track
  is a focusable `role="region"`; mouse drag is available on fine pointers. Previous and next move by one card. A
  progress hairline and a "01–03 / 09" counter (`aria-live`) show position. It never auto-cycles, and it bleeds to
  the viewport edge with `margin-right: calc(50% - 50vw)` (the section uses `overflow-x: clip`).
- **Directories** (services, approach, enquiry categories): the active row gets a surface change (white, or navy on
  obsidian), a 2px gold left bar and a larger numeral. Photographs crossfade at opacity 0 to 1 with scale 1.06 to 1
  over about 900ms.
- **Hover without navigation:** where no route exists yet, hover may lift a surface or draw a gold rule. Never show
  an arrow or pointer cursor that implies a link.

### Photography

- Licensed (Pexels License), stored locally, listed in `scripts/photography.json` and `src/data/images.ts`, and
  processed by `scripts/process-photography.mjs`. The house grade is saturation 0.8–0.88 plus a 10–14% navy
  soft-light layer, exported as WebP at quality 78.
- Subjects: contemporary architecture, details, refined interiors, natural or evening light. No people as subjects,
  no logos, no CGI.
- Photographs are labelled illustrative wherever they could be mistaken for company property ("Illustrative
  architecture", "Illustrative setting").
