# Poola Sai Prasad Reddy — Engineering Portfolio

Production React + TypeScript portfolio showcasing full-stack web applications, C++ algorithmic systems, verified credentials, and live GitHub repository activity.

## Architecture & Engineering Standards

- **Frontend Stack**: React 19, TypeScript (strict `tsconfig`), Vite 8, Tailwind CSS v4, Framer Motion
- **Security & Abuse Protection**:
  - Zero embedded secrets in client code; optional `VITE_CONTACT_ENDPOINT` configured via `.env` (see [`.env.example`](.env.example))
  - Input validation & HTML/control-character sanitization (`src/utils/validation.ts`)
  - Honeypot anti-bot field, minimum-fill timing check, and sliding-window `localStorage` rate limiting (`src/utils/rateLimiter.ts`)
- **Resilience & Observability**:
  - React `ErrorBoundary` isolation (`src/components/common/ErrorBoundary.tsx`) and structured client logging (`src/utils/logger.ts`)
  - Live GitHub REST API integration with loading skeletons, 15-minute `sessionStorage` cache, and explicit retry/offline fallbacks (`src/components/github/GithubActivity.tsx`)
  - Contact form `localStorage` draft persistence with pre-filled `mailto:` and copy-to-clipboard fallbacks
- **Accessibility & SEO**:
  - Skip-to-content link, semantic landmarks, `aria-current="page"` scroll-spy, keyboard `Escape` modal handling, and `prefers-reduced-motion` support
  - Open Graph, Twitter Card, JSON-LD `Person` schema, `public/robots.txt`, and `public/sitemap.xml`

## Local Development

```bash
npm install
npm run dev
```

## Verification & CI Quality Gates

```bash
npm run lint   # oxlint static analysis
npm test       # Vitest + Testing Library unit & component tests
npm run build  # TypeScript check (tsc -b) + production bundle
```

GitHub Actions (`.github/workflows/deploy.yml`) runs `npm run lint`, `npm test`, and `npm run build` on every push to `main` prior to deploying to GitHub Pages.
