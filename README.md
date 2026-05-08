# Interview Repo

A full-stack Next.js application used for live coding interview sessions.

## Prerequisites

**Before cloning,** ensure your environment has the required build toolchain for the native SQLite module. See **[PREREQUISITES.md](./PREREQUISITES.md)** for platform-specific setup instructions (macOS, Windows, Linux).

TL;DR:
- **macOS:** `xcode-select --install`
- **Windows:** `npm install -g windows-build-tools` (run as Administrator)
- **Linux:** `sudo apt-get install build-essential python3`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The database (`interview.db`) is created and seeded automatically on first run. No manual setup required.

## Verify SQLite Works

```bash
node -e "require('better-sqlite3')(':memory:').prepare('SELECT 1').get(); console.log('SQLite OK')"
```

## Tech Stack

- **Next.js 15** — App Router
- **TypeScript** — strict mode
- **SQLite** — via `better-sqlite3` (file-based, no server process)
- **Tailwind CSS** — with a two-layer CSS variable token system
- **Zustand** — client state management
- **React Context** — auth / theme
- **class-variance-authority (CVA)** — component variant system
- **Jest + @testing-library/react** — unit tests

## Running Tests

```bash
npm test
npm run test:watch
npm run test:coverage
```

## Project Structure

```
app/                  Next.js App Router pages and API routes
components/
  ui/                 Primitive components (Chip, Card, Input)
  features/           Feature-level components (ItemList, FilterBar, Header)
context/              React Context providers (AuthContext, ThemeContext)
lib/                  Shared utilities, types, database layer, mock data
store/                Zustand stores (items, UI preferences)
styles/               CSS design token system
```

## Notes

- The database is seeded from `lib/mock-data.ts` on first start. To reset it: `rm interview.db && npm run dev`
- The app defaults to a demo user (Jordan Kim). Switch users via the dropdown in the header.
- Some features are intentionally incomplete or buggy. This is expected.
