# Project memory

## Product intent & audience

- Personal developer portfolio for GitHub user **Imkrishana** (display name: K R I $ H A N A)
- Audience: potential collaborators, employers, and visitors discovering the developer's work
- Must deploy as a fully static site to GitHub Pages, Cloudflare Pages, or Vercel with zero code changes
- Content uses real GitHub profile data (avatar, repos, followers, stars, forks) captured at build time as static data

## Brand personality & voice

- Self-taught Python/JavaScript developer identity
- Professional yet personal tone; authentic and straightforward
- Emphasis on being "open to collaborations"

## Visual design & UX direction

- Single-page layout with sections: Hero, About, Projects, Skills, Contact, Footer
- Hero: avatar, name, animated "open to collaborations" badge, live-style stat counters (repos, followers, stars, forks)
- Projects: grid of real repositories with star/fork counts, language color dots, and direct GitHub links
- Skills: marquee animation plus tag cloud
- Contact: GitHub and Telegram links
- Performance-focused: production output < 60 KB gzipped
- Aesthetic: polished, production-worthy, non-cookie-cutter (per global instructions in `.bolt/prompt`)
- Tech: Tailwind CSS, Lucide React icons, React hooks, `@/` path alias for `src/`

## Decisions, constraints & rationale

- Fully static — no backend or runtime API calls; enables universal static hosting
- GitHub data is hardcoded as a static snapshot (not fetched at runtime) for reliability and zero-config deployment
- Deployment wiring: GitHub Actions workflow for Pages; standard `npm run build` + `dist` publish for Cloudflare/Vercel
- No extra UI/icon packages installed (per `.bolt/prompt` constraints)
- Vite + React as the project framework

## Open questions & assumptions

- GitHub stats (repos, stars, forks) are a build-time snapshot and may go stale — no auto-refresh mechanism currently
- Whether to add optional live GitHub API integration later (would require a token or serverless function)
- Telegram handle and other contact details assumed correct from current data
- No blog or case-study pages yet; scope is a single-page portfolio