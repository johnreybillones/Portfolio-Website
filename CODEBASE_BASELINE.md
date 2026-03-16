# Codebase Baseline (Single-page dark portfolio)

Last updated: 2026-03-16

## 1) Project Purpose
This repository is a Vite + React + TypeScript single-page portfolio site with a dark, cosmic visual style.

Primary UX sections:
- Hero
- About
- Work
- Stack
- Contact
- Footer

The app includes animated background effects (starfield, shooting stars), reveal-on-scroll transitions, and a custom desktop cursor.

## 2) Root-Level Inventory
- `index.html`
  - Vite HTML entry template mounting to `#root`.
- `package.json`
  - Contains `dev` and `build` scripts.
  - Uses Vite 6, React plugin, Tailwind v4 plugin.
  - Includes a large dependency set (many Radix/shadcn-related packages).
- `vite.config.ts`
  - Enables React + Tailwind Vite plugins.
  - Defines alias `@` -> `./src`.
  - Includes raw assets rule for SVG/CSV.
- `postcss.config.mjs`
  - Intentionally empty config (Tailwind v4 via Vite plugin).
- `README.md`
  - Minimal run instructions (`npm i`, `npm run dev`).
- `ATTRIBUTIONS.md`
  - Notes third-party attribution/licensing.
- `src/`
  - All application code and styles.

## 3) Source Architecture

### 3.1 Entry and App Shell
- `src/main.tsx`
  - Renders `App` into root element.
  - Imports global styles from `src/styles/index.css`.
- `src/app/App.tsx`
  - Main composition layer.
  - Tracks page scroll progress and passes it to navbar.
  - Renders page sections in order:
    - Hero
    - About
    - Work
    - Stack
    - Contact
    - Footer
  - Adds section dividers and smooth scroll behavior.
  - Mounts background visuals (`Starfield`) and `CustomCursor`.

### 3.2 Main Portfolio Components
Folder: `src/app/components/`

- `navbar.tsx`
  - Fixed top nav with active section highlighting.
  - Mobile hamburger + slide-down menu.
  - Scroll progress line under navbar.
- `hero.tsx`
  - Name headline, role subtitle, social/email icon links.
  - Blinking cursor effect and small scroll hint.
- `about.tsx`
  - About copy + stats cards with hover glow.
- `work.tsx`
  - Project grid cards with hover movement/glow and tags.
  - Uses image fallback wrapper.
- `stack.tsx`
  - Tech categories and chips.
- `contact.tsx`
  - CTA section and social icon buttons with tooltip.
- `footer.tsx`
  - Minimal footer text line.
- `reveal.tsx`
  - Reusable IntersectionObserver reveal animation wrapper.
- `starfield.tsx`
  - Canvas-rendered stars + shooting stars + parallax.
- `custom-cursor.tsx`
  - Desktop-only custom cursor with dot/ring/spotlight.
- `figma/ImageWithFallback.tsx`
  - Displays fallback visual when image loading fails.

### 3.3 UI Library Layer (Generated/Shared)
Folder: `src/app/components/ui/`

- Contains 46 reusable shadcn/Radix-style UI components (accordion, dialog, tabs, table, etc.).
- Current portfolio shell does not import these UI components directly in `App.tsx`.
- This layer appears scaffolded/available for future expansion.

## 4) Styling and Theme System
Folder: `src/styles/`

- `index.css`
  - Imports fonts, Tailwind, and theme layers.
- `fonts.css`
  - Loads JetBrains Mono from Google Fonts.
- `tailwind.css`
  - Tailwind v4 source declarations.
- `theme.css`
  - CSS variables for both generic theme tokens and custom cosmic palette.
  - Base typography and body defaults.

Theme highlights:
- Dark-first palette (`#03050f`, cyan accent `#00d4ff`).
- Extensive CSS variable tokens for future design system reuse.

## 5) Runtime and Build Tooling
- Bundler/dev server: Vite 6
- Framework: React 18
- Language mode: TypeScript (TSX source)
- Styling: Tailwind CSS v4 + custom CSS variables
- Animation/effects:
  - Native CSS transitions
  - Canvas animation (starfield)
  - IntersectionObserver reveal logic

## 6) Local Run Configuration

### 6.1 Prerequisites
- Node.js 20+ recommended (Node 18.18+ minimum usually works with Vite 6).
- npm 9+.

### 6.2 Install and run
From repository root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (commonly `http://localhost:5173`).

### 6.3 Production build

```bash
npm run build
npx vite preview
```

### 6.4 Optional: pinned local environment (recommended)
If you want fully repeatable local setup, add these files:

1. `.nvmrc`
   - `20`
2. `.npmrc`
   - `engine-strict=true`

And in `package.json` add:

```json
{
  "engines": {
    "node": ">=20.0.0",
    "npm": ">=9.0.0"
  }
}
```

### 6.5 VS Code run/debug configuration (added)
- `.vscode/tasks.json`
  - `dev server`: runs Vite dev server on `127.0.0.1:5173` as a background task.
  - `build`: runs production build.
- `.vscode/launch.json`
  - `Debug Vite App (Chrome)`: launches Chrome debugger at `http://localhost:5173` and starts `dev server` automatically.

## 7) Notes for Future Prompts
Use this as the canonical baseline when asking for modifications:
- The active UI is component-driven under `src/app/components/`.
- The visual identity is dark/cosmic and relies on glow, gradient, and motion.
- A larger generic UI component library already exists but is mostly unused by the current landing-page flow.
- Root scripts currently expose `dev` and `build` only.

## 8) Quick Task Entry Points
- Change global layout/order: `src/app/App.tsx`
- Edit section content:
  - Hero: `src/app/components/hero.tsx`
  - About: `src/app/components/about.tsx`
  - Work: `src/app/components/work.tsx`
  - Stack: `src/app/components/stack.tsx`
  - Contact: `src/app/components/contact.tsx`
- Adjust motion:
  - Scroll reveal: `src/app/components/reveal.tsx`
  - Background stars: `src/app/components/starfield.tsx`
  - Cursor behavior: `src/app/components/custom-cursor.tsx`
- Edit theme tokens: `src/styles/theme.css`
