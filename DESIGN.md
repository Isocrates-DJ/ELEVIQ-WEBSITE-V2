# Design

## Theme

Dark. Target users are SME founders evaluating a premium B2B SaaS during work hours on desktop. The dark theme signals technical precision and premium positioning. It separates Eleviq from the sea of light-mode SME tools (HubSpot, Mailchimp, Notion). The amber accent adds warmth and humanity to an otherwise austere palette without breaking the premium signal.

## Color Strategy

Restrained. Tinted near-black neutrals + one warm amber/gold accent used at ≤10% of surface area. This is correct for premium B2B — the accent communicates precision and warmth simultaneously. Accents are reserved for CTAs, hover states, and key data points. No decorative color.

## Palette

| Token | Value | Role |
|---|---|---|
| `bg` | `#0A0A0B` | Page base |
| `bg-elevated` | `#111114` | Cards, panels, elevated surfaces |
| `bg-inset` | `#070708` | Recessed sections, code blocks |
| `border` | `#1F1F23` | Default borders |
| `border-strong` | `#2A2A30` | Emphasis borders, step numbers |
| `fg` | `#F5F5F7` | Primary text, headings |
| `fg-secondary` | `#B8B8C0` | Body copy, descriptions |
| `fg-muted` | `#8A8A93` | Secondary labels, eyebrows |
| `fg-subtle` | `#5C5C65` | Tertiary text, footnotes |
| `accent` | `#E8A33D` | Primary CTA, active states, accent dots |
| `accent-hover` | `#F4B557` | Hover on accent |
| `accent-subtle` | `#E8A33D14` | Accent tint backgrounds |
| `accent-ring` | `#E8A33D55` | Focus rings |

## Typography

**Typefaces**
- Display/Body: Geist Sans (`--font-geist-sans`) — system-adjacent but purpose-built for screen, cleaner than Inter at large sizes
- Mono/Labels: Geist Mono (`--font-geist-mono`) — used for eyebrows, tier labels, step numbers, micro-copy

**Scale** (1.25 modular, fluid clamp on key headings)
- `6xl`: 4.768rem / lh 1.0 — reserved for hero
- `5xl`: 3.815rem / lh 1.05 — editorial statements, roadmap step numbers
- `4xl`: 3.052rem / lh 1.1 — section h2
- `3xl`: 2.441rem / lh 1.2 — subsection headings, large callouts
- `2xl`: 1.953rem / lh 1.3 — arm headings
- `xl`: 1.563rem / lh 1.4 — agent names (elevated)
- `lg`: 1.25rem / lh 1.55 — hero body, flywheel text
- `base`: 1rem / lh 1.65 — body copy
- `sm`: 0.875rem / lh 1.55 — secondary copy, agent descriptions
- `xs mono`: 0.75rem, tracking 0.18em, uppercase — eyebrows, tier labels

**Heading weight/tracking:** 500 medium, -0.025em tracking (tighter at larger sizes)

**Body:** -0.015em to 0 tracking, 65ch max-width cap

## Components

**Button**
- `primary`: amber fill (`bg-accent`), dark text (`text-bg`), inset top highlight
- `secondary`: elevated bg, border, hover darkens bg
- `ghost`: muted text, hover to fg — text links and low-emphasis actions
- Sizes: sm (h-8), md (h-10), lg (h-12)

**Section**
- `hero`: extra top padding for page entry
- `default`: py-24 md:py-32
- `large`: py-28 md:py-40 — editorial/statement sections
- `compact`: py-16 md:py-20 — footer CTAs, supporting strips

**Eyebrow**
- Font mono, xs, uppercase, tracking 0.18em, muted
- Preceded by a 24px `h-px` rule in border-strong

**Reveal**
- Framer Motion, opacity 0→1 + y 16→0, 400ms ease-[0.22,1,0.36,1]
- Disabled when prefers-reduced-motion
- Stagger via `delay` prop (0.05–0.1s increments)

**Container**
- default: max-w-[72rem], px-6 md:px-8
- wide: max-w-[80rem]
- prose: max-w-[65ch]

## Spacing Scale

4pt base: 4, 8, 12, 16, 24, 32, 48, 64, 96px (Tailwind scale 1–24)

## Motion

Ambient background: two blurred amber radial orbs, CSS keyframe scale/translate. 11s and 15s cycle, opacity fixed at 0.055 and 0.035.
Reveal: fade-up on scroll-in, once. 400ms.
Transitions: 200ms ease-out on color/border changes.
Mobile menu: grid-template-rows 280ms ease-out.
No bounce, no elastic, no layout property animation.

## Layout Patterns

- Left-aligned text (not centered stacks)
- Section header: eyebrow + h2 on left, supporting note on right (flex justify-between on desktop)
- Agent/benefit rows: border-top separator list, 3-column grid [name | role | detail]
- Step rows: border-top separator list with large step number as visual anchor
- Pricing rows: table-style list, Pro row gets bg-elevated tint

## Imagery

Zero imagery — this is a tech/dev-tool brand where the voice is carried by typography and copy. Colored blocks or placeholder imagery would break the aesthetic. The ambient gradient orbs in the hero provide the only non-typographic visual element.
