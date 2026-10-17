# Waset Co Studio — Brand Identity / هوية البراند

**Status:** First formal brand system based on the approved website preview v35, 16 October 2026. The site design is the source; extending these rules to print and other channels is a proposed application of that design.

## 1. Brand idea / الفكرة

**Name:** Waset Co Studio  
**Descriptor:** Post-Production Studio  
**Core line:** **Your footage. Fully felt.**  
**Supporting line:** **Every frame. A feeling.**

Waset is an independent video post-production studio. Its work is presented through editing, color and sound. The identity puts the client's footage first and gives it an elegant, modern frame. Feeling is the outcome promised by the words; the films are the evidence.

**Positioning sentence:** For videographers, agencies, production teams and brands with footage to shape, Waset Co Studio turns that material into films that hold attention and stay with people. This sentence is a synthesis of the website copy, not a new audited business claim.

## 2. Personality / الشخصية

- **Cinematic:** film frames lead every composition.
- **Assured:** simple, direct headlines; no exaggerated promises.
- **Human:** talk about footage, ideas, people and feeling.
- **Precise:** quiet typography and deliberate motion show craft.

The identity should feel calm and premium. It uses generous space, soft curves and subtle blue light. It should never look like a property developer or furniture retailer, even when a featured film shows architecture.

## 3. Logo / الشعار

The existing cleaned Waset mark is the primary identity. The vector files in this kit are copies of the website assets:

| Use | Asset | Ground |
| --- | --- | --- |
| Light page, document, stationery | `logos/waset-ink.svg` | Warm Paper or white |
| Film, dark field, blue identity gradient | `logos/waset-light.svg` | Footage or dark color |

The descriptor **POST-PRODUCTION STUDIO** is separate live text centered under the full mark in the website lockup. Keep the mark's aspect ratio. Avoid stretching, drawing a new letterform, adding a phone or film-reel symbol, or recoloring only part of the SVG. The logo contains a teal accent; place the light version over footage with enough tonal contrast. A calm shadow or a very subtle dark scrim behind footage is preferable to changing the logo.

**Proposed cross-channel guardrails:** leave clear space around the mark at least equal to the height of its first letter; use the full lockup at sizes where the descriptor remains readable, and omit the descriptor at small sizes. These are new guidelines derived from the website lockup, not measurements of an existing print system.

## 4. Color / الألوان

These are sampled from the final CSS and computed browser styles. Use colors by role, not as equal stripes.

| Role | Name | Hex | Primary use |
| --- | --- | --- | --- |
| Background | Warm Paper | `#F7F7F2` | Main ground |
| Surface | Film White | `#FFFFFF` | Buttons, cards, film gallery |
| Foreground | Petrol Ink | `#102A37` | Text, dark controls |
| Muted | Slate Blue | `#47616E` | Secondary text |
| Border | Mist Line | `#D4DFE0` | Restrained hairlines |
| Accent | Waset Teal | `#0AA3BE` | Logo accent, blue card opening |
| Accent secondary | Deep Cyan | `#087DA5` | Interaction and gradient midpoint |

Supporting depth: `#076A8E` finishes the blue identity gradient; `#071922` is used in dark ribbons and overlays. The signature closing-card gradient is `125deg: #0AA3BE → #0891B2 → #087DA5 → #076A8E`. White text sits on that gradient. Use Petrol Ink on Paper/White for long text. Avoid long small copy in teal on white. The gallery surface in v35 is white at roughly **97% opacity** when the background film shows through.

## 5. Typography / الخط

**Plus Jakarta Sans** is the approved font for headings, body copy and interface. The self-hosted variable TTF is included at `fonts/plusjakartasans.ttf`. Paloma and the earlier Space Grotesk/DM Sans experiments are historical alternatives, not current defaults.

| Element | Website behavior | Extension rule |
| --- | --- | --- |
| Large headline | 400 weight, tight tracking, ample line height | Keep short; let 1–2 lines breathe |
| Body | 400–500 weight | Plain, legible sentence case |
| Buttons / navigation | 500–600 weight | Compact and direct |
| Eyebrows / labels | 9–10px uppercase with generous letter spacing | Use sparingly for categories and metadata |

At a large desktop viewport, the hero headline measures 94px with about 1.04 line height and negative tracking; the closing headline measures 88px. Scale responsively rather than copying those pixel values to every format. On print, set type by hierarchy and available space. Do not mix in another display face merely to look more “luxury.”

## 6. Photography and motion / الصورة والحركة

Use **real frames from Waset's own film assets**. Start with the hero frame, then mix landscape work with clean portrait reels. The seven files in `imagery/` are copied from the site's poster/preview stills and show the current visual range; they are examples, not a license or a complete approved portfolio.

Film can flow into Warm Paper through a long, soft fade. The hero currently has gentle color light sampled from its edges. Cards and media use rounded corners rather than hard rectangles. Portrait reels appear as films side by side on desktop, without an iPhone bezel or notch.

Motion should be restrained: one clear entrance, gentle reveals, and enough time to read. Respect reduced-motion settings. Do not add decorative editing timelines, waveforms, heavy glow sheets, fast parallax or unrelated stock interiors.

### Website motion language / لغة الحركة في الموقع

The approved site has a specific sequence, not just a general “smooth animation” style. The complete, numeric handoff for a new website is **[`WEBSITE-DESIGN-BRIEF.md`](WEBSITE-DESIGN-BRIEF.md)**. Give that file to the next designer or coding agent, together with this folder; its source map points to the original scripts for the closest possible match.

1. On first load, the live hero film pulls back from 1.25× into its rounded frame over **1.9s** using `cubic-bezier(.22,1,.36,1)`. Hero text reveals on top with a **650ms** fade/lift and **75ms** stagger.
2. Scrolling expands that **same film element** into a fixed page background over roughly **1.05 hero/viewport heights**. Hero content fades and lifts over the first **0.52 height**; reverse scroll reverses the transformation.
3. Five soft ambient light pools sample the visible film's top and side edges at most every **80ms**. Their colors follow the film; the light fades out in the first **0.6 viewport height** of scroll and stops above the paper fade.
4. Client names rise in sequence; film cards reveal with a restrained scale/mask; the inline film capsule opens inside the Studio headline; the closing blue card gently rises and grows to full size. Desktop portrait reels keep clean unmasked edges.
5. A Pause motion control and `prefers-reduced-motion` switch the page to a complete static layout. The intro is skippable, does not lock scrolling, and film/audio controls remain keyboard usable.

Use the linked brief for exact values, scroll formulas, mobile differences, layering and acceptance checks. A still screenshot or this paragraph alone cannot prove animation parity; compare a running implementation against the approved preview.

## 7. Layout and components / التكوين

- Broad content area around **1450px** on the website, with generous outer margins.
- Media corners around **32–42px**; review cards around **28px**; pill controls use fully rounded ends.
- Thin **1px** borders only when useful for separation.
- White or near-white surfaces give real footage room. The blue gradient is reserved for decisive moments such as the closing invitation.
- Center the hero headline on film; keep text relatively brief.
- Prefer a few strong image blocks over many decorative interface elements.

**Suggested applications:** a film title card can place the light logo over dark footage, then a two-line Jakarta headline; a project proposal can use Warm Paper with Petrol Ink typography and a single blue gradient cover; a social post can use a real video still with minimal category and title text. These examples extend the current website language and should be reviewed in their actual formats before publication.

## 8. Voice and messaging / أسلوب الكلام

The site speaks in short, sensory lines. It describes what Waset does without promising virality or claiming outcomes it cannot prove.

**Observed lines from the website:**

> Your footage. Fully felt.  
> Every frame. A feeling.  
> We turn your footage into films that hold attention. And stay with people.  
> Bring the footage. Bring the idea. We'll help you find the feeling.

**Use:** footage, film, frame, editing, color, sound, attention, feeling, next film.  
**Avoid:** revolutionary, game-changing, content factory, guaranteed viral results, long generic luxury adjectives.

**Writing pattern:** begin with the client's material or idea → name the craft only when relevant → close with a clear invitation. English is the language measured from the current site. Arabic adaptations should preserve the same concise, confident tone; no Arabic master tagline has been approved yet.

## 9. Integrity / حدود الاستخدام

The five review cards on the website are **fictional and labeled samples**. Never use them as customer testimonials in brand material. The displayed client names and numerical proof points were not independently rechecked during this brand extraction. Use verified facts when publishing a new brand asset.

This kit formalizes the existing site language. It does not change the website's main route, replace the current logo, grant a trademark right, or certify that the identity is registered with a third-party design-system service. The source of truth remains the approved `/design-preview.html` until the owner accepts a later change.

## 10. Prompt for designers or agents

> Create a Waset Co Studio asset using the existing Waset SVG mark, Plus Jakarta Sans, Warm Paper `#F7F7F2`, Petrol Ink `#102A37`, and the restrained Waset teal-to-deep-blue gradient. Lead with real post-production footage, keep copy short and human, and use generous space with soft 28–42px media corners. For a website, treat `WEBSITE-DESIGN-BRIEF.md` as the motion specification and compare the live result against the approved preview. Do not introduce phone mockups, decorative editing timelines, unrelated stock imagery, new testimonials, or unsupported performance claims.

**Files:** `WEBSITE-DESIGN-BRIEF.md` is the one-file handoff for a new website; `brand.json` is machine-readable; `tokens.css` contains reusable CSS variables; `brand.html` is the visual guide; `logos/`, `fonts/`, and `imagery/` carry the observed assets.
