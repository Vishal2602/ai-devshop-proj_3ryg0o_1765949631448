# Design System - PDF Tarot Reader

## Design Philosophy

**Mystical meets Minimal.** The visual language balances tarot's esoteric charm with modern software clarity. Every surface serves a purpose. Generous whitespace lets the magic breathe.

The design supports the architecture's stateless simplicity—what you see is what's happening. No hidden complexity, no loading mysteries. Cards flip, progress glows, downloads complete. Every animation communicates state.

---

## Color Palette

### Core Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-void` | `#0a0a0f` | Primary background, the dark canvas |
| `--color-obsidian` | `#16161d` | Card backgrounds, elevated surfaces |
| `--color-smoke` | `#23232e` | Secondary surfaces, hover states |
| `--color-mist` | `#a8a8b3` | Secondary text, subtle elements |
| `--color-moonlight` | `#f0f0f5` | Primary text, key UI elements |
| `--color-starlight` | `#ffffff` | Emphasis, active states |

### Accent Colors (The Mystical Triad)

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-amethyst` | `#9d4edd` | Primary accent, interactive elements |
| `--color-amethyst-dim` | `#7b2cbf` | Hover/pressed states |
| `--color-amethyst-glow` | `#c77dff` | Glows, highlights |
| `--color-gold` | `#ffd700` | Success states, premium feel |
| `--color-gold-dim` | `#b8860b` | Gold hover states |
| `--color-ember` | `#ff6b6b` | Warnings, the "Future" card danger |

### Aura Colors

Each aura type gets a signature color for badges and accents:

| Aura | Color | Hex |
|------|-------|-----|
| Focus Goblin | Forest | `#2d6a4f` |
| Deadline Phantom | Crimson | `#9d0208` |
| Meeting Magnet | Amber | `#fb8500` |
| Scope Creep | Violet | `#7209b7` |
| Coffee Elemental | Brown | `#6f4e37` |
| Reply All Demon | Red | `#d62828` |

---

## Typography

### Font Stack

```css
--font-display: 'Cinzel', 'Palatino Linotype', serif;
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

**Cinzel** for mystical headers—it has that carved-in-stone tarot deck energy.
**Inter** for everything readable—clean, friendly, legible at any size.
**JetBrains Mono** for any code or technical display (file names, etc).

### Type Scale

| Token | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| `--text-xs` | 0.75rem (12px) | 1.5 | 400 | Captions, badges |
| `--text-sm` | 0.875rem (14px) | 1.5 | 400 | Secondary text |
| `--text-base` | 1rem (16px) | 1.6 | 400 | Body text |
| `--text-lg` | 1.125rem (18px) | 1.5 | 500 | Emphasized body |
| `--text-xl` | 1.25rem (20px) | 1.4 | 500 | Section headers |
| `--text-2xl` | 1.5rem (24px) | 1.3 | 600 | Card titles |
| `--text-3xl` | 2rem (32px) | 1.2 | 700 | Page headers |
| `--text-4xl` | 2.5rem (40px) | 1.1 | 700 | Hero display |

### Font Weights

```css
--weight-normal: 400;
--weight-medium: 500;
--weight-semibold: 600;
--weight-bold: 700;
```

---

## Spacing System

8px base unit. Everything aligns to this grid.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 0.25rem (4px) | Tight gaps, icon padding |
| `--space-2` | 0.5rem (8px) | Inline element spacing |
| `--space-3` | 0.75rem (12px) | Small component padding |
| `--space-4` | 1rem (16px) | Standard padding |
| `--space-5` | 1.5rem (24px) | Component gaps |
| `--space-6` | 2rem (32px) | Section spacing |
| `--space-8` | 3rem (48px) | Large section gaps |
| `--space-10` | 4rem (64px) | View-level spacing |
| `--space-12` | 6rem (96px) | Hero spacing |

---

## Border Radius

Soft but not bubbly. Cards feel like physical objects.

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | Small elements, tags |
| `--radius-md` | 8px | Buttons, inputs |
| `--radius-lg` | 12px | Cards, modals |
| `--radius-xl` | 16px | Large cards |
| `--radius-full` | 9999px | Pills, avatars |

---

## Shadows & Elevation

Dark theme shadows require color, not just blur. Layered with subtle purple glow for that mystical depth.

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.4)` | Subtle lift |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(157,78,221,0.1)` | Cards |
| `--shadow-lg` | `0 8px 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(157,78,221,0.15)` | Modals, elevated cards |
| `--shadow-glow` | `0 0 20px rgba(157,78,221,0.3)` | Magical highlight |
| `--shadow-gold` | `0 0 20px rgba(255,215,0,0.3)` | Success glow |

---

## Animation Tokens

Aligned with the architecture's `lib/animations.js`. Every motion is intentional.

### Durations

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-instant` | 0ms | No animation |
| `--duration-fast` | 120ms | Micro-interactions (hover, focus) |
| `--duration-normal` | 240ms | Standard transitions |
| `--duration-slow` | 500ms | Emphasis animations |
| `--duration-flip` | 600ms | Card flip |

### Easings

| Token | Value | Usage |
|-------|-------|-------|
| `--ease-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard deceleration |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Balanced |
| `--ease-bounce` | `cubic-bezier(0.68, -0.55, 0.27, 1.55)` | Playful overshoot |
| `--ease-spring` | `cubic-bezier(0.5, 1.8, 0.5, 0.8)` | Snappy spring |

---

## Component Specifications

### Tarot Card

The hero component. Must feel like holding a real card.

```
Dimensions: 180px × 280px (desktop), scales down proportionally
Border radius: 12px
Background: --color-obsidian
Border: 1px solid rgba(157,78,221,0.2)
Shadow: --shadow-md, upgrades to --shadow-glow on hover

Card back:
- Repeating geometric pattern (CSS generated)
- Subtle animated gradient shimmer

Card front:
- Header: position label (Past/Present/Future) in --text-xs
- Title: card name in Cinzel, --text-2xl, --color-gold
- Illustration area: 60% height, centered icon/symbol
- Footer: meaning text in Inter, --text-sm, --color-mist
```

**Flip Animation:**
- Duration: 600ms
- Type: Spring (stiffness: 100)
- Transform: rotateY(180deg) with perspective(1000px)
- Reveal sequence: Past → Present → Future, 200ms stagger

### Dropzone

Inviting but not overwhelming. The void awaits.

```
Default state:
- Dashed border: 2px dashed --color-smoke
- Background: transparent
- Centered icon + "Drop your PDF here" text
- Subtle pulse animation on icon

Drag over:
- Border: 2px solid --color-amethyst
- Background: rgba(157,78,221,0.05)
- Border glow: --shadow-glow
- Scale: 1.01

Uploading:
- Animated gradient bar at bottom
- Percentage counter
- Cancel button appears
```

### Aura Badge

Small but mighty. Shows the document's true nature.

```
Size: auto width, 28px height
Padding: 4px 12px
Border radius: --radius-full
Background: aura-specific color at 20% opacity
Border: 1px solid aura-specific color
Text: aura-specific color, --text-xs, uppercase, letter-spacing 0.05em
```

### Export Button

The grand finale. Must feel like casting a spell.

```
Default:
- Background: linear-gradient(135deg, --color-amethyst, --color-amethyst-dim)
- Text: --color-starlight
- Padding: 16px 32px
- Border radius: --radius-md
- Shadow: --shadow-md

Hover:
- Scale: 1.02
- Shadow: --shadow-glow
- Duration: 120ms

Loading:
- Spinner replaces text
- Background shifts to animated gradient
- Disabled state

Success:
- Background shifts to gold gradient
- Checkmark icon
- Brief confetti burst above button
```

---

## Layout Patterns

### UploadView

```
┌──────────────────────────────────────┐
│                                      │
│              [Logo]                  │
│                                      │
│     ┌────────────────────────┐       │
│     │                        │       │
│     │      Dropzone          │       │
│     │      (centered)        │       │
│     │                        │       │
│     └────────────────────────┘       │
│                                      │
│         Subtle tagline               │
│                                      │
└──────────────────────────────────────┘
```

- Full viewport height, centered content
- Max-width container: 480px for dropzone
- Generous vertical padding: --space-12

### ReadingView

```
┌──────────────────────────────────────┐
│                                      │
│           Document Title             │
│           [Aura Badge]               │
│                                      │
│   ┌─────┐    ┌─────┐    ┌─────┐     │
│   │     │    │     │    │     │     │
│   │Past │    │Pres │    │Futr │     │
│   │     │    │     │    │     │     │
│   └─────┘    └─────┘    └─────┘     │
│                                      │
│         Summary text area            │
│                                      │
│        [ Export PDF Button ]         │
│                                      │
└──────────────────────────────────────┘
```

- Cards in horizontal row (desktop), stack on mobile
- Card gap: --space-6
- layoutId animation from stacked to spread
- Summary appears after all cards revealed

### Mobile Breakpoints

| Breakpoint | Width | Adjustments |
|------------|-------|-------------|
| `--bp-sm` | 640px | Cards stack vertically |
| `--bp-md` | 768px | Reduced spacing |
| `--bp-lg` | 1024px | Full desktop layout |

---

## States & Feedback

### Interactive States

Every interactive element needs four states:

1. **Default** — Resting state
2. **Hover** — Scale 1.02, shadow increase, 120ms
3. **Active/Pressed** — Scale 0.98, shadow decrease
4. **Disabled** — 50% opacity, no pointer events

### Loading States

- Skeleton shimmer for content loading
- Spinner for actions (24px, --color-amethyst)
- Progress bar for uploads (gradient animation)

### Error States

- Red border glow (--color-ember)
- Inline error message below element
- Shake animation (3 oscillations, 300ms total)

### Success States

- Gold glow (--shadow-gold)
- Check icon fade-in
- Optional confetti burst

---

## Accessibility Notes

- Color contrast ratios meet WCAG AA (4.5:1 for text)
- Focus states: 2px solid ring with offset
- Reduced motion: Respect `prefers-reduced-motion`
- All images have alt text
- Keyboard navigation supported throughout

---

## Asset Requirements

### Icons (24×24 SVG)

- Upload cloud
- PDF file
- Magic wand / sparkle
- Download
- Spinner
- Checkmark
- Warning triangle
- Close / X

### Tarot Symbols (for card illustrations)

Simple geometric symbols for each card archetype:
- Sun, Moon, Stars
- Eye, Hand, Key
- Scroll, Quill, Clock
- Skull, Fire, Lightning

Rendered as SVG paths, single color, can be tinted.

### Certification Stamps

Pre-rendered PNG with transparency:
- "Certified Chaotic Neutral"
- "Officially Cursed"
- "Spiritually Audited"
- "Cosmically Approved"

---

## Design-Architecture Alignment

This design system directly supports the technical architecture:

| Architecture Decision | Design Support |
|----------------------|----------------|
| **Two endpoints (analyze/render)** | Clear visual separation: ReadingView for analyze results, ExportButton triggers render. User understands the two-step flow. |
| **Stateless operation** | No "saved" states to design. What you see is current. Loading states show active processing. |
| **Fast analyze (~500ms)** | Quick card flip sequence feels responsive. No need for heavy skeleton states. |
| **Slower render (~2s)** | Export button has dedicated loading animation. User knows to wait. |
| **Memory-only files** | No file management UI needed. Upload → Result → Done. |
| **Animation tokens in lib/animations.js** | CSS variables mirror JS constants. Same values, two implementations. |
| **Error handling (fallback reading)** | "The Corrupted Scroll" fallback card designed with same visual treatment—failure feels intentional. |
| **No persistence** | No history view, no saved readings. Design is ephemeral like the data. |

---

*This design system is intentionally constrained. A tarot reading should feel special, not cluttered. Let the cards do the talking.*
