# datameneses.com Design System

> Subtle, beautiful, minimalistic. A developer-platform brand: a stark near-white-on-black duet, broken at hero scale by a multi-colour mesh gradient that is the entire decorative system.

---

## 1 · Context

**datameneses.com** is a developer platform — the kind of product whose marketing page is written for engineers who already know the syntax. Its surface is a deployment dashboard and the marketing site that sells it. The voice is calm, technical, and unembellished; the visual system earns its confidence by subtraction rather than addition.

The system has two working surfaces:

| Surface | What it is | UI kit |
|---|---|---|
| **Marketing site** | The public product site — hero, feature bands, template grid, pricing, footer. | `ui_kits/marketing/` |
| **Console** | The signed-in product — project overview, deployment list, domains, settings. | `ui_kits/console/` |

### Sources

The system was built from exactly one supplied source:

- **`uploads/design.md`** — a complete design-language specification (`version: alpha`, `name: Subtle-Gradient-Design-System`). It carries the full colour set, a 14-step type scale, radius / spacing / elevation ladders, a ~30-entry component inventory with extracted numeric values, and an `Examples (illustrative)` block of ten `ex-*` kit-mirror surfaces.

No codebase, Figma file, repository, slide deck, logo file, icon set, font binary, or photography was supplied. **Everything in this project traces back to `uploads/design.md`.** Where the source is silent, the gap is called out explicitly below rather than invented over.

### What is missing from the source (and what we did about it)

| Gap | Resolution | Needs your input |
|---|---|---|
| **Fonts** — `Compass Sans` / `Compass Mono` are bespoke; no binaries supplied | Substituted **Inter** (400/500/600) and **JetBrains Mono** (400/500) from Google Fonts, per the source's own substitution guidance. `Space Grotesk` is loaded as the documented third editorial face. | **Yes** — send the real `.woff2` files and we swap `tokens/fonts.css`. |
| **Logo** — no mark of any kind | The brand name is set in plain weight-600 display type (`Wordmark`). Nothing was drawn. | **Yes** — send the mark. |
| **Icons** — no icon font, sprite, or SVGs | Substituted **Lucide** (1.5px stroke, geometric, 24px grid) from CDN, wrapped in `Icon`. See [Iconography](#5--iconography). | **Yes** if you have a house set. |
| **Imagery** — no photography or illustration | Template thumbnails fall back to brand gradient pairs; no stock imagery was invented. | Optional. |
| **Motion** — no timing documented | Added a deliberately near-invisible motion scale (`tokens/motion.css`), flagged under *Intentional additions*. | Confirm or correct. |
| **Customer logos** — none supplied | `LogoStrip` renders names as plain type until real marks arrive. | Optional. |

---

## 2 · Content fundamentals

**`voice.md` at the root of this system is the authoritative voice reference and it wins over this section.** It is Felipe's own voice principles: the non-negotiable content rules (no fabricated stats, no manufactured urgency, never name or imply an employer, concrete over vague), "The floor" — a banned-words-and-patterns layer that overrides every style choice — and the PT-BR and English registers with verbatim source extracts. Read it before writing a single line of copy for anything in this brand, in either language, and run the relevant self-check at the end of it before shipping. The rules below are this design system's surface-level typographic conventions for UI copy; where the two ever disagree, `voice.md` is right.

Two consequences worth naming up front, because they contradict habits this file used to encourage: **no em-dashes in short copy at all** (ads, carousel slides, captions, button labels, card body), and one or two at most in longer prose only where they clearly beat a comma or a period. And **no binary contrasts** — "not X, it's Y", "the question isn't X, it's Y" — even in a headline. State the claim directly.

The copy is written for someone who is already convinced the problem exists and just wants to know whether you solved it.

**Casing.** Sentence case everywhere. Headlines, buttons, nav links, card titles — all sentence case. The single exception is the **uppercase mono eyebrow** (`EDGE NETWORK`, `DEPLOYMENT`, `STATUS`) and table headers. Nothing else is ever uppercased, and nothing is ever Title Cased.

**Punctuation.** Headlines end with a period. That full stop is load-bearing — it makes a claim sound like a fact rather than a pitch.

> *Ship products, not infrastructure.*
> *Your product, shipped.*
> *One platform for every workload.*
> *Get started in seconds.*

No exclamation marks. Ever. No ellipses for suspense. Em-dashes are not a rhythm crutch: none in short copy, one or two in a long paragraph only where they clearly beat a comma or a period (see `voice.md`).

**Person.** Second person for the reader, first-person plural for the platform, and the platform stays in the background:

> "Push to git and every branch gets a URL. You keep writing code; we keep the servers boring."

Never "Users can…". Never "Our revolutionary platform…". The product is the subject of a sentence only when it is doing something concrete.

**Length.** Headlines are three to six words. Leads are one or two sentences and never wrap past two lines at 620px. Card body copy is a single sentence. If a sentence needs a semicolon to survive, it usually needs to be two sentences.

**Numbers and claims.** Concrete and specific, never rounded up for drama. "3.2s", "40 regions", "about 20 seconds" — not "lightning fast", not "10x faster". Where a number is a measurement it is set in the mono face.

**Technical vocabulary is not softened.** `git`, `commit`, `branch`, `edge`, `cold start`, `SSO` all appear unglossed. The reader is an engineer. Explaining `git push` to them is the one thing that would break the voice.

**Emoji: never.** Not in headlines, not in body, not in empty states, not in changelog entries. The mono face and the gradient carry all the personality the brand needs.

**Empty and error states** are a plain statement followed by one instructive line:

> "No deployments yet." / "Connect a repository and push to main."
> "Build failed." / "Module not found: ./lib/db"

Never apologetic, never chirpy. No "Oops!", no "Something went wrong 😕".

**Micro-copy** stays lowercase-verb-first and short: `copy`, `copied`, `Deploy`, `Import repository`, `Talk to sales`. Button labels are verbs; nav labels are nouns.

---

## 3 · Visual foundations

### Colour

**Dark is the default and canonical polarity.** A stark duet: near-white `#f5f5f5` on pure black `#000000`, arbitrated by a 10-step gray scale where every divider, disabled state, and border has its own deliberate step. Cards sit at `#0a0a0a` — barely off the canvas, separated by a light hairline ring rather than a shadow. Almost nothing is pure white except the primary CTA.

The numeric ramps (`--ds-gray-100` → `--ds-gray-1000`, and the same for every accent) are **contrast scales, not lightness scales**: `100` sits closest to the canvas, `1000` is furthest from it. That is what makes one set of token names serve both polarities — `--ds-gray-1000` is `#f5f5f5` in dark and `#171717` in light. Never hard-code a hex where a ramp step exists, and never assume `900` is "dark".

**Light is an escape hatch, not a peer.** Set `data-theme="light"` on `<html>` to flip the whole system; every semantic token, ramp step, and elevation level flips with it. Ship the black canvas unless a specific surface (a printed page, an embedded widget on someone else's white site) demands otherwise.

Ink is not decoration; **light is the conversion target.** Every primary CTA on every surface is the ramp's far end — a white pill with a near-black label. There is no brand blue button, no accent fill. The one place saturated colour appears at scale is the mesh gradient.

Semantic colours (`#e5484d` error, `#f5a623` warning, `#0072f5` link/info, `#2ee8b8` cyan) each carry a base / soft-fill / deep-contrast triad and appear only at badge, glyph, and inline-link scale. Their soft fills are deep tints of the hue on black, never pastels. **Do not introduce a sixth accent.**

### The mesh gradient

Cyan `#00dfd8` · blue `#007cf0` · violet `#7928ca` · magenta `#ff0080` · coral `#ff4d4d` · amber `#f9cb28`, composed as six overlapping radial stops, blurred 40–56px, faded into the page at the bottom edge. It appears **behind the hero and at most one feature band per page.** It is treated as one object: never cropped to a single colour, never reordered, never miniaturised to an icon or badge. Its only sub-hero appearance is as the 16:9 cap on a `TemplateCard`, where it reads as artwork rather than as chrome.

The three source pairs — Develop (blue→teal), Preview (violet→pink), Ship (coral→amber) — remain available as discrete two-stop linear gradients for card caps and thin accent rules.

### Type

**Compass Sans** (substituted: Inter) carries everything narrative; **Compass Mono** (substituted: JetBrains Mono) carries the technical layer. Weights are 400 / 500 / 600 — **600 is the ceiling**, and promoting a headline to 700 is the single fastest way to make the brand look like someone else's.

Display sizes are tracked aggressively negative: `-2.4px` at 48px, `-1.28px` at 32px, `-0.96px` at 24px, `-0.6px` at 20px. Body sits at 0 or `-0.28px`. Reverting to default tracking breaks the voice more visibly than a wrong colour would.

Mono appears in exactly four places: section eyebrows, table headers, code/terminal mockups, and technical metadata (commit SHAs, durations, filenames). Body paragraphs are never mono.

### Backgrounds

Flat colour only. **No photography, no illustration, no repeating pattern, no texture, no grain, no noise overlay.** Surfaces cycle `#000000` → `#0a0a0a` → `#161616` down the page, and one full polarity flip — a near-white band with dark type, the `ink` tone — *is* the depth cue that separates a section from the rest. Use it once per page, twice at most. Terminals and code blocks stay dark in both polarities (`--surface-code`); they are the one surface that never flips. A single soft white halo behind a hero mark (`--ds-halo`) and a faint architectural grid (`--ds-grid-line`) are the only permitted atmospherics. The mesh gradient is the sole exception and the sole decoration.

Imagery, when a project supplies it, is expected to be cool-toned and desaturated — screenshots, product UI, and monochrome customer logos at 60% opacity. There is no warm-grain, no duotone, no colour-wash treatment in this system.

### Elevation and shadow

Five levels, all built from **stacked small offsets plus an inset hairline ring** — never a single blurred drop:

```
L1  inset 0 0 0 1px #ffffff14
L2  0 1px 1px #00000052                               + ring
L3  0 2px 4px #00000052, 0 8px 8px -8px #0000005c     + ring
L4  0 2px 4px #00000052, 0 8px 16px -4px #0000005c    + ring
L5  0 1px 1px #00000052, 0 8px 16px -4px #0000005c,
    0 24px 32px -8px #00000070                        + ring
```

On black, **the light ring does nearly all the work** — a drop shadow on a near-black card is invisible, so the ring rises from 8% to 14% white as the level climbs and the drops exist only to darken the ground beneath. The ring is what keeps the card edge crisp at every level; a card with a drop shadow but no ring looks wrong immediately. On the polarity-flipped light band the ring inverts to `inset 0 0 0 1px #0000001f` and the drop is removed entirely. In light polarity the whole ladder reverts to its black-on-white values.

There are **no inner shadows** beyond that ring, and **no protection gradients** — text never sits on imagery, so it never needs one. Where a gradient must fade (the bottom of the mesh) it fades to `--surface-canvas`, whatever the canvas currently is.

### Cards

`#0a0a0a` (or `#0e0e0e`) fill · 8px radius for marketing and 12px for large callouts · the inset hairline ring · a Level 2–4 stacked shadow · 16px padding in dense grids, 24px default, 32px for callouts and pricing. **No coloured left border, no accent stripe, no gradient fill, no icon-in-a-tinted-circle.** A card's title is `display-sm` (20/28/600/-0.6) and its body is `body-sm` at `--text-body`.

### Borders and radii

One hairline colour, `#ebebeb`, at 1px. `#a1a1a1` is used only where a divider must survive on a soft band or where a control is focused.

Radius has two distinct scales that coexist deliberately: **6px** (`--ds-radius`) for in-app chrome — nav buttons, inputs, dropdowns, sidebar rows — and **100px** for marketing CTAs. Tab pills sit at 64px. **Never mix the 100px CTA pill and the 6px nav button on the same screen** — pick the scale that matches the surface.

### Spacing and layout

4px base unit; every value is a multiple of 4. Bands are 64–96px tall in padding (192px for a hero that needs to let the gradient breathe); content holds a 1400px max width and centres, with 24px desktop gutters and 16px on mobile. The canonical inline gap is 24px.

The rhythm is **large gaps outside, tight stacks inside**: 96px between bands, 8px between a card's eyebrow / title / body, then 24px before its CTA. Reversing that — cramped bands with airy card interiors — is the most common way to get this system subtly wrong.

Fixed elements: the 64px nav bar sticks to the top with a hairline bottom border. Nothing else is fixed — no floating action buttons, no sticky footers, no persistent banners.

### Transparency and blur

Used in exactly two places: the mesh gradient (blurred, semi-opaque, decorative only) and the modal scrim (`#17171766` with a 2px backdrop blur). **No frosted-glass navs, no translucent cards, no glassmorphism.** Every card is opaque.

### Motion

Deliberately near-invisible — *intentional addition, the source documents no timing.* 80ms instant / 150ms fast / 250ms medium, all on `cubic-bezier(.4, 0, .2, 1)`. Only opacity, background-colour, border-colour, box-shadow, and 1–2px transforms are animated. **No bounce, no spring, no slide-in, no scroll-triggered reveal, no parallax, no looping gradient animation.**

### Interaction states

- **Hover — primary button:** the white fill steps back one notch on the ramp (`--ds-gray-1000` → `--ds-gray-800`). **Secondary button:** fill goes canvas → `--surface-soft`, border `--ds-gray-300` → `--ds-gray-400`. Both are expressed as ramp steps, so both polarities behave identically. **Nav link:** text lifts to ink and a full-radius ghost pill fills with `#f5f5f5`. **Card (interactive):** shadow steps up one level and the card lifts 2px. **Table row:** background goes to `#fafafa`.
- **Press:** `scale(.985)` on buttons. No colour change beyond hover — the scale carries it.
- **Focus:** a `--ds-gray-500` border plus a 3px `--surface-inset` halo. Never a coloured glow.
- **Disabled:** 45% opacity, `not-allowed` cursor. No greyed-out replacement fill.
- **Active / selected:** ink fill for pills and tabs; a soft inset fill plus a 2px ink bar at the left edge for sidebar rows.

---

## 4 · Intentional additions

Everything below is *not* in `uploads/design.md`. It was added because the ten `ex-*` example surfaces in the source imply it and consuming projects need it. Everything else maps 1:1 to a source entry.

- **`Icon`** — a wrapper for the substituted Lucide set. The source names no icon system but every kit surface needs glyphs.
- **`Wordmark`** — the brand name in plain type, standing in for the absent logo. Isolating it in one component means a real logo is a one-file swap.
- **`tokens/motion.css`** — a minimal timing scale. The source documents no motion.
- **`Badge` tones beyond `secondary`** — the source defines only the neutral pill; success / warning / error / info tones were derived from the existing semantic triads for the console's build-status column.
- **`DataTable`, `Modal`, `Toast`, `EmptyState`, `SidebarRow`** — direct realisations of the source's `ex-data-table-cell`, `ex-modal-card`, `ex-toast`, `ex-empty-state-card`, and `ex-app-shell-row` example specs.

Not built, deliberately: Select, Checkbox, Radio, Switch, Tooltip, Avatar, Accordion, Breadcrumb. The source defines none of them, and a component with no counterpart in the source is something consumers would trust and designers would not recognise. Ask and we'll add them.

---

## 5 · Iconography

**The source shipped no icon assets** — no icon font, no sprite sheet, no SVG directory, no PNG set, and no naming convention. This is a flagged substitution.

**Substitute: [Lucide](https://lucide.dev) 0.544.0**, loaded from CDN (`cdn.jsdelivr.net/npm/lucide-static`). It was chosen because it matches what the source implies everywhere else: 1.5px uniform stroke, geometric construction, 24px grid, square caps softened to round joins, outline-only with no filled variants. It sits in the same register as the brand's geometric sans.

**How icons are rendered.** `Icon` fetches the glyph's SVG once per name, caches it, and inlines it — so its strokes inherit `currentColor` and no per-colour asset is needed. The span reserves its box before the glyph arrives, so nothing shifts. **No SVG is hand-authored anywhere in this project.** (A CSS-mask approach was tried first and abandoned: cross-origin mask images are dropped at paint and every icon rendered as a solid square.)

```jsx
<Icon name="arrow-right" size={16} />
<Icon name="git-branch" size={14} style={{ color: 'var(--text-mute)' }} />
```

**Sizes.** 14px inside 14px body rows and table cells · 16px default, in buttons and sidebar rows · 20px alongside display type · 24–32px as the lone glyph in an empty state.

**Colour.** Icons take `currentColor`. Idle and decorative glyphs sit at `--text-faint` (#a1a1a1); active and interactive glyphs at `--text-ink`. A semantic colour appears on a glyph only in `Toast` and status `Badge`s.

**Emoji are never used.** No unicode characters stand in as icons either — with two typographic exceptions that are text, not iconography: the `→` in an announcement banner and the `✓`/`✗` in terminal output and do/don't specimens.

**Stroke weight** defaults to 1.75 — the light end of Lucide's range, to sit alongside the brand's calm 600-weight display ceiling. Override per-icon with `strokeWidth`.

**If you have a house icon set**, drop the SVGs into `assets/icons/` and repoint the `CDN` constant in `components/icons/Icon.jsx` at `../../assets/icons/`. Nothing else changes — shipping them same-origin also removes the CDN dependency entirely.

---

## 6 · Index

### Root
| File | What |
|---|---|
| `readme.md` | This document — context, content fundamentals, visual foundations, iconography, index. |
| `SKILL.md` | Agent-Skill front matter so this folder works as a Claude Code skill. |
| `styles.css` | Global entry point. `@import` list only — link this one file. |
| `thumbnail.html` | Homepage tile for the design system. |

### `tokens/` — CSS custom properties
`fonts.css` (webfont loading + substitution notice) · `colors.css` (gray/blue/red/amber/purple/teal/pink scales, semantic aliases, gradient pairs, mesh) · `typography.css` (families, weights, the 14-step scale) · `spacing.css` · `radius.css` · `elevation.css` · `layout.css` (page widths, header + form heights, breakpoints) · `motion.css` · `base.css` (body, links, selection, code resets).

### `components/` — 26 components in 8 groups

| Group | Components |
|---|---|
| `buttons/` | **Button**, **NavButton**, **TabPill**, **IconButton** |
| `icons/` | **Icon** |
| `forms/` | **Input** |
| `surfaces/` | **Card**, **TemplateCard**, **PricingCard**, **CodeBlock** |
| `navigation/` | **NavBar**, **NavLink**, **SidebarRow**, **Footer**, **Wordmark** |
| `marketing/` | **HeroBand**, **Band**, **MeshGradient**, **Banner**, **LogoStrip**, **InlineLink** |
| `feedback/` | **Badge**, **Toast**, **Modal**, **EmptyState** |
| `data/` | **DataTable** |

Each directory holds `<Name>.jsx`, `<Name>.d.ts` (props contract), `<Name>.prompt.md` (what & when, usage, variants), and one `*.card.html` specimen.

### `ui_kits/` — full-screen recreations
- **`marketing/`** — `index.html` (interactive click-through), `Home.jsx`, `Pricing.jsx`, `Templates.jsx`, `SiteChrome.jsx`, `README.md`
- **`console/`** — `index.html` (interactive click-through), `Overview.jsx`, `Deployments.jsx`, `Domains.jsx`, `Settings.jsx`, `AppShell.jsx`, `README.md`

### `templates/` — starting points for consuming projects
- **`marketing-page/MarketingPage.dc.html`** — full product landing page: mesh hero, logo strip, 3-up feature cards, ink workloads band with terminal, closing mesh CTA, 4-column footer.
- **`console-screen/ConsoleScreen.dc.html`** — signed-in app shell: 64px header, 232px sidebar, 4-up stat strip, deployment table, terminal and usage panel.

Each template loads the system through its sibling `ds-base.js`; consumers edit one line in that file to repoint the base path.

### `guidelines/` — foundation specimen cards
21 cards across **Colors** (core, gray scale, text, semantic, accents, gradient pairs, mesh) · **Type** (display, body, mono, weights, tracking) · **Spacing** (scale, rhythm in use) · **Shape** (radius scale, two pill scales) · **Elevation** (ladder, card chrome) · **Brand** (wordmark, voice).

### `assets/`
Empty by design. No logo, icon, font, or image binaries were supplied with the source. See the gap table in §1.
