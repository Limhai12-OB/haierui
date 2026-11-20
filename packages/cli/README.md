# @trylimhai/haierui

Add animated React components from [HaierUI](https://github.com/Limhai12-OB/haierui) to your project. The CLI copies each component's source into your codebase, so you own it and can change anything.

## Usage

Run it from your project's root:

```bash
npx @trylimhai/haierui add shimmer-button
```

Add several at once:

```bash
npx @trylimhai/haierui add shimmer-button tilt-card toast
```

See every component:

```bash
npx @trylimhai/haierui list
```

It works with pnpm, yarn and bun too (`pnpm dlx @trylimhai/haierui add …`, `bunx @trylimhai/haierui add …`).

## What it does

1. Downloads the component and saves it to `src/components/ui/` (or `components/ui/` if you don't use a `src` folder).
2. Installs any npm packages it needs (usually `motion`), using the package manager your lockfile points to.
3. Keeps the `"use client"` directive for Next.js projects and removes it for plain React (Vite, Remix…).

## Options

| Option | Description |
| --- | --- |
| `-p, --path <dir>` | Save components somewhere else |
| `-o, --overwrite` | Replace files that already exist (they're skipped by default) |
| `--no-install` | Don't install npm dependencies |
| `--registry <url>` | Use a different HaierUI registry (also `HAIERUI_REGISTRY`) |

## Requirements

Node 18+, React 18+ and Tailwind CSS.

## License

MIT
