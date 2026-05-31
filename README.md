# otp-completion

React + TypeScript + Vite starter, scaffolded with **pnpm**.

## Getting started

```bash
pnpm install
pnpm dev       # start dev server (http://localhost:5173)
pnpm build     # type-check + production build to ./dist
pnpm preview   # serve the production build locally
pnpm lint      # run ESLint
```

## Deploying to Vercel

This project ships with a `vercel.json` that rewrites all routes to `index.html`,
making client-side routing work out of the box.

### Option 1 — Vercel CLI

```bash
pnpm dlx vercel        # first-time deploy / link
pnpm dlx vercel --prod # production deploy
```

### Option 2 — Git import

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. In the [Vercel dashboard](https://vercel.com/new), import the repo.
3. Vercel auto-detects Vite. The defaults are correct:
   - **Framework preset:** Vite
   - **Build command:** `pnpm build`
   - **Output directory:** `dist`
   - **Install command:** `pnpm install`

That's it — no extra configuration required.

## Stack

- React 19
- TypeScript 5.6
- Vite 6
- ESLint 9 (flat config) + typescript-eslint
