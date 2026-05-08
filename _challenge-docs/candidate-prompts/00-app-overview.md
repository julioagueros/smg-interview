# The App — Quick Reference

> This section is the same in every challenge prompt. Read it once, then skip it on subsequent challenges.

---

## What Is This?

**Interview Repo** is a work item tracker — a simplified internal tool for managing tasks across multiple data sources. Think of it as a lightweight project management dashboard.

When you run the app you will see:
- A list of **work items** (bugs, features, tasks) with status, priority, and tags
- **Filter controls**: free-text search, status chips, priority chips
- A **header** with a user-switcher dropdown and a light/dark theme toggle
- Items scoped to the **current user's data permissions** — switch users to see the view change

### Key Domain Concepts

| Concept | What it means |
|---------|--------------|
| **Item** | A unit of work with `id`, `title`, `status`, `priority`, `sourceId`, `tags`, and optional `assigneeId` |
| **Source** | A logical data partition. There are five: `src-alpha` through `src-epsilon` |
| **User permissions** | Each user can only see items whose `sourceId` is in their permitted sources list |

Switch users in the header dropdown to observe how the item list changes.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15, App Router, TypeScript strict mode |
| State | Zustand (filter/sort/items), React Context (auth, theme) |
| Styling | Tailwind CSS + CSS custom property token system (`styles/theme-vars.css`) |
| Components | `class-variance-authority` (CVA) for variant-based component styling |
| Database | SQLite via `better-sqlite3` — file-based, no server process |
| Tests | Jest + `@testing-library/react` |

---

## Running the App

```bash
npm install
npm run dev
# → http://localhost:3000
```

```bash
npm test          # run all tests
npm test -- --watch  # watch mode
```

**Reset the database** (re-seeds from mock data):
```bash
rm interview.db && npm run dev
```

---

## Project Layout

```
app/
  page.tsx                     Main dashboard
  api/items/route.ts           GET all items, POST new item
  api/items/[id]/route.ts      GET, PUT, DELETE single item
  api/recommendations/route.ts Stubbed — always returns []
components/
  ui/          Chip, Card, Input (primitive components)
  features/    ItemList, FilterBar, Header (feature components)
context/       AuthContext (current user), ThemeContext (light/dark)
lib/
  types.ts                     All TypeScript interfaces
  permissions.ts               Permission filtering logic
  db.ts                        Database connection singleton
  db-init.ts                   Schema + seed
store/
  items-store.ts               Zustand: filter state, sort state, items
  ui-store.ts                  Zustand: theme, sidebar
styles/
  theme-vars.css               Two-layer CSS token system
```
