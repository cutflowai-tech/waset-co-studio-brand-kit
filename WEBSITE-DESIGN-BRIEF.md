# Waset Co Studio — Website Design Transfer Brief

**Give this file and its enclosing `brand-kit` folder to the designer or coding agent building a new Waset site.** It captures the approved visual language and the actual motion behavior of `/design-preview.html?v=35` on 16 October 2026. Build new pages and content within this identity; reproduce the recognizable colors, shapes, typography, film treatment and choreography. Read `BRAND.md` and use the assets in this folder for the full identity. A snapshot of the original site source is included in `reference-code/` so the designer can inspect the working implementation even without the website repository.

## 1. The look to reproduce

- **Brand:** Waset Co Studio, an independent video post-production studio. Existing Waset vector logo only: `logos/waset-ink.svg` on light surfaces and `logos/waset-light.svg` over film/dark fields. The small `POST-PRODUCTION STUDIO` descriptor is centered live text under the whole mark.
- **Type:** Plus Jakarta Sans throughout (`fonts/plusjakartasans.ttf`). Large editorial headlines use 400 weight, tight tracking and short lines. Small uppercase labels are sparse, tracked and precise.
- **Color:** Warm Paper `#F7F7F2`; Film White `#FFFFFF`; Petrol Ink `#102A37`; muted Slate Blue `#47616E`; Mist Line `#D4DFE0`; Waset Teal `#0AA3BE`; Deep Cyan `#087DA5`. Signature card gradient: `linear-gradient(125deg,#0AA3BE 0%,#0891B2 42%,#087DA5 72%,#076A8E 100%)`.
- **Geometry:** content width near 1450px, generous margins; hero top corners 42px on desktop, 29px on mobile; landscape film corners up to 42px, portrait film corners up to 32px, review cards about 28px, closing card 36px desktop / 28px mobile, pill controls 999px.
- **Media:** real moving film frames lead. Portrait reels sit next to each other on desktop, in simple rounded film frames with a fine `#D4DFE0` border. No simulated phone, notch, fake editing timeline or waveform.
- **Surfaces:** the selected-work gallery is `rgba(255,255,255,.97)` over the background film. Its white fade before and after is long, about `clamp(240px,32vw,480px)`. The closing card sits on white with a restrained teal glow behind it; its interior is the blue gradient.

## 2. Motion signature — reproduce this sequence

| Moment | Exact visible behavior | Implementation measures from the approved site |
| --- | --- | --- |
| First load, hero entrance | Film starts about 25% closer, then pulls back into the large rounded hero frame. The film **stays behind** the logo, navigation, headline and controls throughout. Text appears over the moving film. The paper fade at the bottom remains visible. | Web Animations API: frame geometry and film `scale(1.25) → scale(1)` over **1900ms**, `cubic-bezier(.22,1,.36,1)`. Enlarged frame is capped to viewport with visible gutters: **24px desktop / 12px mobile**. Shade opacity `.8 → 1`. Header, hero message and footer children reveal at `opacity 0 → 1`, `translateY(14px) → 0`, **650ms**, same easing, **75ms stagger**. |
| Intro control | The entrance can be skipped; it never locks scrolling. Scrolling, resizing, Tab, Escape, tab visibility change or reduced-motion change ends it cleanly. | Skip button; 3.6s fail-safe. Do not run entrance for reduced motion, hash navigation, restored scroll position or browser back/forward navigation. |
| Hero becomes background | As the visitor scrolls, **the same live video element** expands from the hero frame to a fixed viewport background. Corners flatten to zero; hero text/navigation/control content fades and moves up slightly; the film remains under later sections. Scrolling back reverses it. | `smoothstep(clamp(scrollY / (min(heroHeight,viewportHeight)*1.05)))` controls film top, left, width, height and radius. Hero content uses a faster progress over `min(heroHeight,viewportHeight)*.52`: opacity `1 → 0`, Y `0 → -24px`; make hidden content inert after `.98`. A Warm Paper veil grows from `0 → .76` over the expanded film. Never create a second mismatched video layer. |
| Smooth scroll | Wheel movement feels deliberate so the hero transformation is visible, while touch and keyboard remain usable. | Lenis **1.3.27**, `autoRaf:true`, `lerp:.065`, `wheelMultiplier:.65`, `syncTouch:true`, `syncTouchLerp:.085`, `touchMultiplier:.85`; cap wheel delta to ±180. Anchor offset −90px. Stop smooth scrolling in dialogs and honor reduced motion or Pause motion. Equivalent behavior is acceptable if a different library is required. |
| Ambient film light | A very soft YouTube-like color spill follows the **visible top and side edges** of the film, without showing a blurred duplicate frame or a hard rectangular boundary. It disappears before the bottom paper fade and as the hero scrolls away. | Sample a 48×27 canvas using the visible `object-fit:cover` crop. Average 5×5 pixel areas at top-left, top, top-right, left and right; update at most every **80ms** on decoded frames. Feed five CSS radial light pools (sample alpha `.42`, overall layer `.86`, mobile `.72`). Fade layer opacity `1 → 0` over the first `.6*viewportHeight` of scroll. No sampling for cross-origin media without permission; use poster/fallback. Hide for reduced motion. |
| Client names | Names gently lift into place one after another as the row enters view. | Each name starts at opacity `.2` and Y `32px` desktop / `18px` mobile, then reaches opacity `1` and Y `0`. Use smoothstep as top moves through the window from `.92*viewportHeight` across `.38*viewportHeight`; offset each item by `.055` progress. |
| Film cards | Rounded media is revealed as a restrained mask/scale entrance, then stays still and readable. A hovered poster moves in gently; the play affordance responds. | Entrance: scale `.94 → 1`, Y `32px → 0` desktop / `16px → 0` mobile; inset mask `12% → 0` for featured film and `5% → 0` for others, over a `.62*viewportHeight` scroll window. Portrait cards in v35 have **no clip-path reveal**, preserving clean vertical edges. Poster hover `scale(1.04)` over **700ms** with `cubic-bezier(.2,.7,.2,1)`. Video preview crossfade `.35s`. Play control grows to `1.09` on hover/focus. |
| Studio inline film | The small film capsule inside “Every frame. A feeling.” opens horizontally as its headline enters. The capsule stays part of the text, not a separate card. | Pill/organic capsule with `clip-path:inset(0 var(--capsule-inset) round 999px)`; horizontal inset `29% → 0` through a `.52*viewportHeight` scroll window. |
| Closing invitation | A blue gradient card rises and scales gently into its final place, over a white film-to-paper fade with a soft teal light behind it. It finishes before the visitor reaches the page bottom. | Card scale **`.88 → 1` desktop / `.94 → 1` mobile**; Y **`30px → 0` desktop / `16px → 0` mobile**. Progress starts near `.95*viewportHeight` and uses smoothstep; travel is capped near `.65*viewportHeight`, adjusted for remaining page length. Card `transform-origin:center top`. |

**Shared interpolation:** `smoothstep(p) = p*p*(3-2*p)` with `p` clamped to `[0,1]`. Drive scroll-linked effects with requestAnimationFrame only while relevant elements are near view (IntersectionObserver with roughly 120px vertical root margin). Read stable parent geometry before writing transformed child styles to prevent feedback/jitter.

## 3. Interaction and accessibility

- The hero video may attempt audible autoplay; if the browser blocks sound, show a clear **Play with sound** action. Provide a **Pause motion** control. The content must work when either control is used.
- Opening a selected film pauses/mutes the hero. Keep one audible film at a time; the hero stays muted after the selected film closes. Give portrait films their natural aspect ratio.
- A film, dialog, form or button must work with keyboard focus, not hover alone. On focus, remove reveal transforms/masks when needed so the focused film is fully visible.
- With `prefers-reduced-motion:reduce` or Pause motion, show the complete static layout immediately: no intro, ambient glow, scroll-linked transforms, masked cards or smooth scrolling. Keep a poster image where a motion video would have been.
- Avoid forced scroll lock during the intro. Pause smooth scroll within an open modal/dialog only. Keep touch scrolling natural.

## 4. Source of truth for exact replication

The paths below are inside this handoff folder under `reference-code/`. They are a snapshot of the v35 source, not the files to edit for the new site. The original website repository contains the live counterparts.

| Concern | Current files |
| --- | --- |
| Complete page and base visual layout | `reference-code/design-preview.html`, `reference-code/design-preview.css` |
| Opening entrance | `reference-code/assets/cinema-experience.js`, `reference-code/assets/cinema-experience.css` |
| Hero film handoff to fixed background | `reference-code/assets/hero-background.js`, `reference-code/assets/hero-background.css` |
| Edge-color ambient light | `reference-code/assets/hero-ambient.js`, `reference-code/assets/hero-ambient.css` |
| Client, card, inline capsule and closing reveals | `reference-code/assets/scroll-motion.js`, `reference-code/assets/scroll-motion.css` |
| Approved v35 surfaces and fades | `reference-code/assets/preview-surfaces.css` |
| Smooth scrolling | `reference-code/assets/preview-surfaces.js`, `reference-code/assets/vendor-lenis-1.3.27.*` |
| Film playback and controls | `reference-code/design-preview.js` |

Source URL when the local server is running: `http://127.0.0.1:8765/design-preview.html?v=35`. The URL works only on this computer; this document and `reference-code/` are the portable references. The HTML source refers to media paths, but video binaries are deliberately outside the brand kit and Git, so the reference-code snapshot is for inspection rather than a standalone playing clone. For a different website, use licensed footage belonging to that project while keeping the same motion system.

## 5. Paste this into the other design chat

> Design and build a new website using the attached **Waset Co Studio brand kit** as the binding visual and motion reference. Read `WEBSITE-DESIGN-BRIEF.md` and `BRAND.md` first, then inspect the original v35 source snapshot in `reference-code/` before implementing. Use the existing Waset logo, Plus Jakarta Sans, the exact paper/ink/teal palette, rounded film-first composition, translucent white gallery and blue-gradient closing treatment. Recreate the motion signature in section 2 with its timing, easing, scroll distances, edge-sampled ambient light, reversibility, reduced-motion behavior and controls. Adapt the content and information architecture for the new site's service; do not blindly copy the current homepage text or unverified client/review claims. Show desktop and mobile designs, then implement and compare the actual animation behavior against the reference. If live original preview access is unavailable, use the source snapshot and numeric descriptions; state where exact visual parity cannot be verified.

**Acceptance check:** On load the camera pulls back inside the hero while text remains above it; scroll expands that same film behind the page; edge-color light is soft and disappears above the bottom fade; clients, film cards, inline capsule and closing card reveal with the measures above; reverse scroll reverses the hero and section reveals; Pause motion and reduced-motion render a complete still page; desktop and mobile retain the Waset palette, type and shapes.
