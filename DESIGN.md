---
name: Kora & Loom
colors:
  surface: '#fbf8fc'
  surface-dim: '#dcd9dd'
  surface-bright: '#fbf8fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f2f7'
  surface-container: '#f0edf1'
  surface-container-high: '#eae7eb'
  surface-container-highest: '#e4e1e6'
  on-surface: '#1b1b1e'
  on-surface-variant: '#55423d'
  inverse-surface: '#303033'
  inverse-on-surface: '#f3f0f4'
  outline: '#89726c'
  outline-variant: '#dcc1b9'
  surface-tint: '#9b4427'
  primary: '#5e1700'
  on-primary: '#ffffff'
  primary-container: '#7c2d12'
  on-primary-container: '#ff9b7b'
  inverse-primary: '#ffb59e'
  secondary: '#a53c19'
  on-secondary: '#ffffff'
  secondary-container: '#fb7b54'
  on-secondary-container: '#6b1a00'
  tertiary: '#33302b'
  on-tertiary: '#ffffff'
  tertiary-container: '#4a4641'
  on-tertiary-container: '#bab4ae'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#ffb59e'
  on-primary-fixed: '#3a0b00'
  on-primary-fixed-variant: '#7c2d12'
  secondary-fixed: '#ffdbd1'
  secondary-fixed-dim: '#ffb59f'
  on-secondary-fixed: '#3a0a00'
  on-secondary-fixed-variant: '#842503'
  tertiary-fixed: '#e8e1db'
  tertiary-fixed-dim: '#ccc5bf'
  on-tertiary-fixed: '#1e1b17'
  on-tertiary-fixed-variant: '#4a4641'
  background: '#fbf8fc'
  on-background: '#1b1b1e'
  surface-variant: '#e4e1e6'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 3.5rem
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.5rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.875rem
    fontWeight: '500'
    lineHeight: '1.25'
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.75rem
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Inter
    fontSize: 0.6875rem
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.1em
  price:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 3rem
---

## Brand & Style

This design system embodies modern understated luxury, tailoring an aesthetic defined by restrained elegance, tactile warmth, and editorial discipline. Drawing inspiration from modern fashion houses such as Lemaire, Studio Nicholson, and Margaret Howell, the interface functions as a neutral gallery canvas that prioritizes garment textures, silhouette clarity, and architectural compositions.

The brand personality is contemplative, disciplined, and refined. Visual noise is actively eliminated in favor of generous structural margins, disciplined typographic proportions, and subtle 4px architectural accents. The emotional response sought is serene confidence, discernment, and deliberate ease.

## Colors

The palette balances warm organic undertones with architectural rigor:

- **Canvas & Surfaces:** The default viewport canvas utilizes a subtle warm off-white (`#FAF9F6`), while product modules and elevated cards rest upon pure, crisp white (`#FFFFFF`) to ensure fabric tones remain authentic and undistorted.
- **Brand Primary:** Terracotta Espresso (`#7C2D12`) anchors interactive call-to-actions, hero accents, and brand touchpoints with earthy resonance.
- **Brand Secondary:** Warm Rust (`#9A3412`) serves as an active interactive state, hover cue, and secondary focal accent.
- **Typography & Structure:** Primary copy is rendered in Deep Charcoal (`#18181B`) for soft contrast against light backgrounds. Secondary copy and editorial metadata use Muted Stone (`#57534E` and `#78716C`). Structural divisions, fine borders, and keyline frames utilize Stone Line (`#E7E5E4`).

## Typography

Typography delivers an intentional cadence of modernist clarity and editorial rhythm:

- **Headlines:** Set in `Plus Jakarta Sans`, titles leverage smooth geometries with tight letter-spacing to convey contemporary refinement across editorial lookbooks and product collection headers.
- **Body & Captions:** Handled by `Inter` for clarity, legibility, and neutral presence across descriptions, garment specifications, and sizing guides.
- **Price Figures:** Set using `Inter` with `font-variant-numeric: tabular-nums` to maintain aligned vertical figures when parsing currencies (e.g., `₹14,500`).
- **Micro-labels & Category Tags:** Formatted in uppercase with extended letter-spacing (`0.08em` to `0.1em`) to invoke luxury catalog detailing.

## Layout & Spacing

The spatial model relies on a rhythmic 12-column grid on desktop, scaling to 6 columns on tablet and 2 columns on mobile viewports.

- **Air & Proportion:** Space between editorial blocks is intentionally generous (`space-xl` and higher) to evoke the layout of an art publication.
- **Responsive Layout:**
  - **Desktop (1024px+):** Outer canvas margin of `4rem` with `2.5rem` gutters. Product tiles typically span 3 or 4 columns; feature lookbook spreads span full 6 or 12 columns.
  - **Tablet (768px - 1023px):** Outer margin of `2rem` with `1.5rem` gutters. Product tiles span 3 columns.
  - **Mobile (<768px):** Outer margin of `1.25rem` with `1rem` gutters. Product catalog utilizes a 2-column or full single-column alternating rhythm.

## Elevation & Depth

Visual hierarchy is created through flat layering, subtle tonal differences, and disciplined keyline borders rather than heavy drop shadows:

- **Surface Tiers:** Baseline canvas sits on warm off-white (`#FAF9F6`). Cards, flyout drawers, and modals use pure white (`#FFFFFF`) with 1px structural outlines in `#E7E5E4`.
- **Borders & Dividers:** 1px hairline borders (`#E7E5E4`) establish hierarchy between editorial sections, navigation headers, and collection filter bars.
- **Subtle Ambient Lift:** When modals or cart drawers emerge, depth is articulated through a warm backdrop veil (`rgba(24, 24, 27, 0.4)`) paired with a minimal soft ambient occlusion (`0 20px 40px -15px rgba(24, 24, 27, 0.08)`).
- **Terracotta Accent Bars:** Key highlighted modules, such as seasonal campaign callouts or garment care notes, incorporate a structured 4px solid `#7C2D12` accent border along the left edge.

## Shapes

The design system embraces an architectural soft radius profile (`roundedness: 1`), keeping corners crisp, grounded, and modern:

- **Default Elements (`0.25rem` / 4px):** Applied to primary buttons, input fields, badges, and quick-add overlays.
- **Containers & Modals (`0.5rem` / 8px):** Applied to slide-over drawer corners, image hover modules, and notification toasts.
- **Pills:** Avoided across the system to preserve structural geometry; pill shapes are reserved solely for live status dots or promotional micro-indicators.

## Components

### Buttons
- **Primary:** Solid `#7C2D12` background, white `#FFFFFF` text, `0.25rem` radius, `0.75rem 1.75rem` padding. Hovers transition to `#9A3412`.
- **Secondary / Ghost:** Transparent background, 1px border in `#18181B`, `#18181B` text. Transitions to solid `#18181B` with white text on hover.
- **Tertiary (Text link):** Unstyled background, `#18181B` text with an underline offset of 4px using a 1px `#E7E5E4` line that deepens to `#7C2D12` on hover.

### Form Inputs & Selectors
- **Input Fields:** Crisp `#FFFFFF` surface with a 1px `#E7E5E4` border, `0.25rem` radius, `0.75rem 1rem` interior padding. Placeholder text in `#78716C`. Focus state shifts the border to `#7C2D12` with no loud outer glow.
- **Checkboxes & Radios:** Minimalist square (4px radius) and circular frames with a 1px `#57534E` border. Selected states fill with `#7C2D12` and a crisp white inner check/dot.

### Chips & Filters
- **Attribute Filters (Size, Color):** Clean rectangular chips with 1px `#E7E5E4` borders. Active selections invert to deep charcoal `#18181B` background with white text, or display an interior `#7C2D12` selection ring.

### Product Cards
- **Structure:** Pure white `#FFFFFF` base container framed with an optional hairline border or seamless edge-to-edge photography.
- **Image Treatment:** Aspect ratios of 3:4 or 4:5 with soft hover crossfades displaying alternate draping or garment details.
- **Metadata:** Product title in `body-sm` (`#18181B`), garment material attribute in `label-sm` (`#78716C`), and tabular price in `price` token (`₹`).

### Editorial Callouts
- Rectangular modules featuring a solid 4px `#7C2D12` accent border along the vertical axis, set against `#FAF9F6` with generous internal padding (`space-lg`).