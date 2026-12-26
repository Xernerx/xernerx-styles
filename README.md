<!-- @format -->

# `@xernerx/styles`

Official Xernerx Design System CSS design tokens, Tailwind CSS v4 base stylesheet, and optional cosmetic surface/overlay/icon themes.

## Installation

```bash
pnpm add @xernerx/styles
```

## Usage

Import the base stylesheet in your application CSS (Next.js PostCSS or Vite `@tailwindcss/vite`):

```css
@import '@xernerx/styles/globals.css';

/* Optional: Suite surface, overlay, and icon pack cosmetics */
@import '@xernerx/styles/cosmetics.css';
```

If you only want the CSS custom properties and Tailwind `@theme` definitions without base resets:

```css
@import 'tailwindcss';
@import '@xernerx/styles/tokens.css';
```

Typed token and preset constants are also available from TypeScript/JavaScript:

```ts
import { XERNERX_ACCENT_PRESETS, XERNERX_DEFAULT_ACCENT, XERNERX_CSS_VARS } from '@xernerx/styles';
```

## License

Apache-2.0 © Xernerx Studios
