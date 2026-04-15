# LavanyaOS Design System

**Purpose:** Premium, multi-branch operations dashboard for Hindu devotional products retail. Executive-powerful dashboards, fast/minimal billing interfaces.

**Tone:** Reliable, elegant, premium — refined and distinctly human, never generic or AI-template.

## Palette (Light Mode)

| Token | OKLCH | Hex | Usage |
|-------|-------|-----|-------|
| Background | 0.97 0.02 70 | #FDF6EC | Main canvas, cream warmth |
| Foreground | 0.10 0.01 265 | #1C1C1E | Body text, primary hierarchy |
| Card | 1.0 0 0 | #FFFFFF | Surfaces, elevated content |
| Primary | 0.35 0.12 7 | #7B1C2E | Sidebar, primary buttons, headings |
| Accent | 0.62 0.15 62 | #C9963A | KPI values, badges, active states |
| Success | 0.54 0.14 142 | #27AE60 | Status badges, approval states |
| Destructive | 0.52 0.20 22 | #C0392B | Alerts, error states |
| Border | 0.88 0.02 70 | #E8DDD0 | Hairline dividers, subtle separation |
| Muted | 0.92 0.04 70 | #F5EDE2 | Secondary surfaces, hover states |

## Typography

| Role | Font | Scale | Weight | Use |
|------|------|-------|--------|-----|
| Display | Fraunces (serif) | 32–48px | 600–900 | Section headings, KPI titles, brand hierarchy |
| Body | General Sans (sans) | 14–16px | 400–500 | Content, UI labels, descriptions |
| Mono | JetBrains Mono | 12–14px | 400–500 | Numbers, order IDs, branch codes |

## Structural Zones

| Zone | Surface | Border | Use |
|------|---------|--------|-----|
| Header | White (card) with subtle shadow | 1px border-bottom (cream) | Global nav, search, branch selector |
| Sidebar | Deep maroon primary | None | Navigation, branch switching, user menu |
| Dashboard | Cream background | None | Main content area, generous padding |
| Card sections | White card with subtle shadow | Hairline cream divider | KPI cards, order lists, inventory tables |
| Footer | Muted/light cream | 1px border-top | Status bar, pagination, insights |

## Component Patterns

- **Cards:** White `bg-card`, `shadow-subtle` (0 1px 3px / 8%), 12px radius, 16px padding, cream hover overlay.
- **Badges:** Rounded pill (`rounded-full`), `px-3 py-1`, 12px font, gold/maroon/green fills with 10% opacity backgrounds.
- **KPI displays:** Large serif headings in accent gold, small uppercase labels, tabular numerics.
- **Buttons:** Primary (maroon bg, white text), secondary (cream bg, maroon text), destructive (red), all `rounded-lg`.
- **Sidebar items:** Maroon background, white text, gold accent underline on active state, 24px vertical rhythm.
- **Tables:** Alternating cream row backgrounds, 1px cream borders, hover state adds 2% darker overlay.

## Depth & Shadow

- `shadow-subtle`: 0 1px 3px / 8% — cards, hover states
- `shadow-elevated`: 0 4px 12px / 12% — modals, popovers, prominent cards
- No glow, no neon, no blurs — restraint and clarity.

## Spacing & Rhythm

- Base unit: 8px
- **Sections:** 24px padding (dashboard content areas)
- **Cards:** 16px padding internal, 12px border-radius, 16px gap between cards
- **Typography:** 6px line-height variants, generous letter-spacing on serif headings (0.02em)
- **Icons:** 20px size, 4px stroke

## Motion

- Default transition: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` (smooth easing)
- Entrance: Subtle fade-in (100ms), scale (95→100%)
- Hover: Background shift, shadow elevation, foreground lift

## Signature Detail

Gold accent (#C9963A) appears on KPI values, active navigation states, and badge accents — creating visual focus and luxury without excess. Every interactive element signals primary action through maroon + gold pairing.

## Dark Mode

Sidebar lightens to deep maroon (0.30 L), card to near-black (0.16 L), text inverts to 0.95 L. Accent gold maintains 0.68 L for readability. Chart colors tuned for contrast.

## Constraints

- No purple, no teal, no default Tailwind blues
- Maximum 3 typeface families (serif display, sans body, mono data)
- Cards never float without context — always part of a composed grid
- Active states are never secondary — gold accent or maroon lift
- Billing screens stay minimal (white card on cream, clear button hierarchy)
- Branch data always labeled with location context (e.g., "Chennai Central — ₹45,200")
