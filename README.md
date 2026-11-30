# Matheus Ribeiro — Full Stack Developer Portfolio

Modern, modular developer portfolio built from scratch with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, and **Motion**, combining curated registry components (`PixelatedCanvas`, `CutoutCard`, and `Dock`) over a unified global Light/Dark token architecture.

- **Live site:** [portfolio-matheuz.vercel.app](https://www.portfolio-matheuz.vercel.app/)
- **LinkedIn:** [linkedin.com/in/matheus-ribeiro-lima](https://www.linkedin.com/in/matheus-ribeiro-lima/)
- **GitHub:** [github.com/limematheuz](https://github.com/limematheuz)

## Architecture

```text
src/
├── components/
│   ├── sections/   # Modular page sections (Hero, Projects, Experience/Education, Stack, Dock, Footer)
│   └── ui/         # Reusable primitives (PixelatedCanvas, CutoutCard, Dock, Badge, ButtonLink)
├── data/           # Typed ES/EN single source of truth for projects, timeline, education & stack
├── hooks/          # System-aware & persistent color-scheme hook
├── lib/            # Class merging utilities
└── styles/         # Global Light/Dark CSS custom properties & Tailwind v4 theme
```

## Development (pnpm)

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm build
```
