# HaierUI

Animated React & Next.js components you can copy and paste. Built with Tailwind CSS and [Motion](https://motion.dev), with light and dark mode support.

No package to install: pick a component, copy the code into your project, and make it yours.

## Components

63 components across 9 categories: buttons, cards, backgrounds, text effects, navigation, inputs, feedback (toasts and loaders), data display and layout.

## Using a component

1. Install the dependencies listed on the component's page (most need `motion`).
2. Copy the code into `components/ui/<name>.tsx`.
3. Import and use it.

Requirements: React 18+ and Tailwind CSS. For the Next.js App Router, keep the `"use client"` directive; for plain React (Vite etc.) you can drop it.

### Dark mode

Components use Tailwind's `dark:` variant. If you toggle dark mode with a `.dark` class (instead of the system setting), add this to your global CSS (Tailwind v4):

```css
@custom-variant dark (&:where(.dark, .dark *));
```

## Running the site locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding a component

1. Write the component in `src/registry/ui/<slug>.tsx`.
2. Write a usage example in `src/registry/demos/<slug>.tsx`.
3. Add an entry to `src/registry/meta.ts` and `src/registry/demos.ts`.

`npm run dev` and `npm run build` regenerate the syntax-highlighted code automatically (`npm run registry` does it manually).

## License

[MIT](./LICENSE)
