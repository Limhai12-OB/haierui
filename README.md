# HaierUI

Animated React & Next.js components you can copy and paste. Built with Tailwind CSS and [Motion](https://motion.dev), with light and dark mode support.

No package to install: pick a component, copy the code into your project, and make it yours.

## Components

128 components across 9 categories: buttons, cards, backgrounds, text effects, navigation, inputs, feedback (toasts and loaders), data display and layout.

## Using a component

With the CLI, from your project's root:

```bash
npx @trylimhai/haierui@latest add shimmer-button
```

It saves the file to `components/ui/` (or `src/components/ui/`) and installs what it needs. Or by hand:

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

## The CLI

The `haierui` npm package lives in `packages/cli`. It downloads components from the deployed site's `/r/<slug>.json` files, which `scripts/build-registry.mjs` generates into `public/r/` on every dev and build.

It reads from https://haierui.trylimhai.site (`DEFAULT_REGISTRY` in `packages/cli/bin/haierui.mjs`). To publish a new version, bump `version` in `packages/cli/package.json` and in the `VERSION` constant, then run `npm publish` from `packages/cli`.

To try it against your local site, run `npm run dev` here, then from another project run `HAIERUI_REGISTRY=http://localhost:3000 node /path/to/packages/cli/bin/haierui.mjs add shimmer-button`.

## License

[MIT](./LICENSE)

## Security checks

`npm run check` scans the repo for hidden or obfuscated code: overly long lines, code pushed off-screen with whitespace, encoded blobs, risky APIs like `eval` or `child_process`, unexpected `package.json` scripts and a missing `.env*` ignore rule. CI runs it before installing anything. To run it on every commit too:

```bash
git config core.hooksPath .githooks
```
