# Handoff: Alicia Menor Gómez — Personal Landing Page

## Overview
A single-page personal portfolio/landing site for a Product Manager. Hero with a photo, a typewriter headline, and a draggable terminal window that types out a bio; a scrolling recognitions marquee; About (bio + stats + experience timeline + education); References (testimonials); Projects (split "At the Office" vs "Out of the Office" case studies); Contact CTA; footer.

## About the Design Files
The file in this bundle (`design-reference.dc.html`) is a **design reference built in HTML** — a working prototype showing the intended look, copy, and behavior. It is not production code to copy directly. The task is to **recreate this design in the target codebase's existing environment** (React, Vue, plain HTML/CSS, etc.) using its established libraries and patterns — or, if no environment exists yet, pick the framework best suited to a static personal site (e.g. plain HTML/CSS/JS, or a lightweight React/Next.js static export) and implement it there.

Open `design-reference.dc.html` directly in a browser to see/interact with the live prototype (scroll, hero terminal drag, hover states).

## Fidelity
**High-fidelity.** Colors, typography, spacing, and copy are final. Recreate pixel-perfectly.

## Screens / Views
Single scrolling page, sections top to bottom:

1. **Header** (fixed) — logo "A<", nav (about / references / projects / contact), "let's talk" pill button. Background/text color cross-fades between dark (over hero) and light (`headerBg`/`headerInk` states) once scrolled past ~85% of viewport height. 2px accent progress bar pinned to the very top, width = scroll progress.

2. **Hero** — full-bleed dark section (`#0d0d0b`), 230vh tall with a `position: sticky` inner viewport-height stage (scroll-driven zoom/fade). Right-aligned photo (`assets/alicia-hero.jpeg`) masked with a horizontal gradient fade into the dark background, plus a subtle animated "typing glow" over the hands and a "screen light" glow over the face. Left-aligned copy: typewriter H1 "Hi, I'm Alicia" with blinking caret, then a "▸ start / open terminal" button. Clicking it reveals a draggable terminal card (drag by its top bar) that types out a bio script line by line with a live clock. Bottom-left corner shows a hint label ("PRESS START TO OPEN THE TERMINAL" → "SCROLL ↓").

3. **Recognitions marquee** — dark full-width strip, infinite horizontal auto-scroll of award/recognition text separated by accent-colored ✦.

4. **Nav cards** — two link cards (About / Projects) in a responsive grid, light background.

5. **About** — heading "Hi, I'm Alicia." + 2 bio paragraphs; two stat cards (2× ecommerce sales in 6 months, +25 technical partners standardized) and one wide stat card (8 → 20 provinces); experience timeline list (org / role · sector / years rows); Education + "Also" (certifications) two-column footer block.

6. **References** — 2-column grid of quote cards (quote, avatar placeholder, name, role).

7. **Projects** — dark section, two columns:
   - **At the Office** (building icon, accent-colored): one full case card — Mahou San Miguel, role/years, summary paragraph, row of result stats (8 → 20 provinces in 1yr, 2× digital sales in 6mo, 20% recurrence, €90k comms budget).
   - **Out of the Office** (mountain + sun icon, accent-colored): intro line, then one **featured** case card with image placeholder + tags + blurb (GAPING), followed by simple text-only cards (title + blurb, no image/tags) for the remaining cases (Círculo, SalarySailor, Fufu).

8. **Contact** — dark section with a mouse-following radial glow, big CTA heading, availability line, 3 pill buttons (send email / linkedin / download cv).

9. **Footer** — copyright + "A<" mark.

## Interactions & Behavior
- **Scroll-driven hero**: `photoScale`/`photoShift` scale the photo and `copyOpacity`/`copyShift` fade+shift the hero copy as scroll progress (`p`) advances through the 230vh hero section.
- **Typewriter**: H1 types character by character (setInterval, ~58ms/char with a 6-tick delay). After it completes, the "start" button appears; clicking sets `phase = 2`, opening the terminal, which then types its script.
- **Draggable terminal**: pointerdown on the top bar starts a pointermove/pointerup drag that repositions the card via absolute `left`/`top`.
- **Header theming**: toggles between dark-on-transparent and light-on-cream based on scroll position (`light = y > vh * 0.85`).
- **Scroll progress bar**: width = `scrollY / (scrollHeight - innerHeight)`.
- **Counters**: `c1` (2×) and `c2` (+25) animate up via `requestAnimationFrame` easing once the About section's stat row is 2.2 viewport-heights into scroll.
- **Contact glow**: radial gradient div follows `mousemove` clientX.
- **Reveal-on-scroll**: elements with `data-reveal` fade/rise in using CSS `animation-timeline: view()` (scroll-triggered), no JS.
- **Hover states**: nav cards, experience rows, stat cards, reference cards, project cards, and buttons all lighten/darken border+background on hover (see inline `style-hover` in the source for exact values).
- **Responsive**: grids use `repeat(auto-fit, minmax(...))` to reflow to 1 column on narrow viewports; the terminal caps at `min(90vw, 470px)`; header nav scrolls horizontally on very narrow widths.

## State Management
- `p` (0–1 scroll progress within hero), `scrollY`, `h1n` (chars typed in H1), `termn` (chars typed in terminal), `phase` (0 idle → 2 terminal open), `c1`/`c2` (animated counters), `glowX` (contact section mouse glow position), `light` (header theme boolean), `termX`/`termY` (terminal drag position, null until dragged/resized), `w` (window width for responsive terminal defaults).
- Data arrays (see source `class Component` fields): `jobs` (experience timeline), `jobsFull` (Mahou case detail), `cases` (project case studies — first entry is the featured "At the Office"... actually "Out of the Office" card, rest render as text-only), `refs` (testimonials).

## Design Tokens
- **Colors**: background cream `#f2f0ea`, ink `#14130f`, dark sections `#0d0d0b` / `#14130f`, off-white text on dark `#f2f0ea` / `#f4f2ec`, accent orange `oklch(0.68 0.15 45)` (links/hover/progress bar), lighter accent `oklch(0.78 0.13 45)` (project icons/labels on dark), terminal green `rgba(200,255,230,0.9)` on `rgba(8,14,12,0.72)` glass background, green status dot `oklch(0.78 0.16 145)`.
- **Typography**: Archivo (400/500/600/700) for body/headings, JetBrains Mono (400/500) for labels/mono UI/nav/buttons — both via Google Fonts.
- **Type scale**: H1 hero `clamp(40px,6.6vw,96px)`, section H2 `clamp(26–30px, ~3vw, 40–52px)`, body `clamp(15px,1.18vw,17.5px)`, mono labels 10.5–13px with `letter-spacing: 0.1–0.18em`.
- **Radius**: 12–18px on cards/panels, 999px (pill) on buttons/tags.
- **Borders**: `rgba(20,19,15,0.12–0.16)` on light sections, `rgba(242,240,234,0.12–0.2)` on dark sections.

## Assets
- `assets/alicia-hero.jpeg` — hero photo (provided).
- Icons (building for "At the Office", mountain+sun for "Out of the Office") are hand-built from CSS borders/shapes in the source, not image/SVG files — recreate as simple vector icons (e.g. Lucide/Heroicons equivalents: `building-2`, `mountain`) or keep as CSS shapes.
- Avatar placeholders in References and the project image placeholder in "Out of the Office" are striped placeholder blocks — replace with real photos/screenshots when available.

## Files
- `design-reference.dc.html` — the full design/prototype (structure + all inline styles + interaction logic in the bottom `<script>` block).
