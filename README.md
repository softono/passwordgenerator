# Password Generator

A simple, single-page password generator inspired by [Proton Pass](https://proton.me/pass/password-generator) and [LastPass](https://www.lastpass.com/features/password-generator). Generates three passwords at once, supports random and memorable password types, and works entirely in your browser — nothing is sent to a server.

## Features

- **Two password types**
  - **Random** — a character-based password with a configurable length (8–64).
  - **Memorable** — a passphrase built from a word list with a configurable word count (3–8) and separator (dot, hyphens, periods, commas, underscores, numbers, or symbols).
- **Options** — toggle Uppercase, Lowercase, Numbers, and Symbols independently. At least one must stay selected.
- **Editable length/word count** — drag the slider or type a value directly.
- **Three passwords shown at once**, each with a one-click Copy button.
- **Dark / light mode** toggle, persisted to `localStorage` and matched to system preference on first load.
- Cryptographically secure randomness via `crypto.getRandomValues` (no `Math.random`).

## Getting started

Install dependencies and run the dev server with [Bun](https://bun.sh):

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app. Edit `src/app/page.tsx` — the page auto-updates as you save.

## Scripts

| Script                | Description                             |
| ---------------------- | ---------------------------------------- |
| `bun run dev`          | Start the development server             |
| `bun run build`        | Build for production                     |
| `bun run start`        | Run the production build                 |
| `bun run lint`         | Lint the codebase with ESLint            |
| `bun run typecheck`    | Type-check with `tsc --noEmit`           |
| `bun run format`       | Format the `src` directory with Prettier |
| `bun run format:check` | Check formatting without writing changes |

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org) 7
- [Tailwind CSS](https://tailwindcss.com) 4
