# Duel.com Dice Game Clone

## Development Guidelines

### Visual Comparison
- Always compare implemented components against https://duel.com/dice to ensure 1:1 styling, colors, and animations
- After making any visual changes, open the localhost in the browser and compare side-by-side with duel.com
- Match spacing, border radius, font sizes, colors, and transitions exactly

### Viewport Testing
- Always check that the game behaves exactly the same on mobile and desktop
- Test at minimum these viewport widths: 375px (mobile), 768px (tablet), 1280px (desktop)
- Verify layout, interactions, and animations work correctly at all sizes
- The game uses `flex-col` on mobile and `flex-row lg:` on desktop

### Tech Stack
- Vite 5 + React + TypeScript
- Tailwind CSS v4 (CSS-first config with `@theme` in index.css, no tailwind.config.js)
- Radix UI (`radix-ui` unified package) for Tabs, Switch primitives
- Motion (`motion/react`) for animations
- Lucide React for icons
- Node.js 20.10.0 (Vite 5 required due to Node version constraint)

### Key Patterns
- Game math is zero-edge: multiplier = 100 / winChance
- Three interconnected inputs (Multiplier, Roll Over, Win Chance) - editing one recalculates the others
- Slider drag uses pointer events with setPointerCapture
- Result badge uses spring animation (Motion)
- All backend data is mocked (random rolls, no real API)
