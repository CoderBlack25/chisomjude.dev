# Chisom Jude - portfolio

Single-page portfolio built with React, TypeScript, Vite and Tailwind CSS, with a live GitHub contribution calendar.

## Setup

Requires Node.js 22 or later and pnpm.

```sh
pnpm install
cp .env.example .env
pnpm dev
```

| Variable | Purpose |
| --- | --- |
| `GITHUB_USERNAME` | Account whose contributions are shown |
| `GITHUB_TOKEN` | GitHub personal access token, used only on the server |
| `PORT` | Local API port. Keep it at `3005` unless you also change the proxy in `vite.config.ts` |

Never give the token a `VITE_` prefix: Vite would include it in the browser bundle.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs Vite and the local API server together |
| `pnpm build` | Type-checks and builds to `dist/` |
| `pnpm lint` | Runs ESLint |
| `pnpm preview` | Serves the build without the API |
| `pnpm start` | Serves the build and the API with Express |

## How the GitHub API works

The browser calls `/api/github/contributions`. Two entry points serve that route, and both use `lib/githubContributions.js`:

- `server/index.mjs`: Express, for local development and `pnpm start`
- `api/github/contributions.js`: the Vercel function used in production

## Editing content

- Projects: `src/components/data/projects-data.ts` (the section is hidden while the list is empty)
- Toolkit: `src/components/data/toolkit-data.tsx`
- Resume: placeholder in `src/components/Hero.tsx`; add `public/resume.pdf` and link to it when ready

## Deployment

Hosted on Vercel. Set `GITHUB_USERNAME` and `GITHUB_TOKEN` in the project's environment variables. Canonical and social image tags use the production domain Vercel provides at build time, so system environment variables must be exposed to the build.
