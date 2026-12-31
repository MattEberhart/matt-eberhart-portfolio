# AGENTS.md

Guidance for any coding agent working in this repository. `CLAUDE.md` only imports this file.

## Commands

```bash
pnpm dev        # Start development server
pnpm build      # Production build
pnpm lint       # Run ESLint
pnpm start      # Start production server

pnpm build:vinext   # Build for Cloudflare Workers (needs Node 22+)
pnpm start:vinext   # Run the built Worker locally (secrets in .dev.vars)
pnpm exec cf deploy --prebuilt  # Deploy the build to Cloudflare
```

No test suite is configured.

## Architecture

Single-page portfolio built with **Next.js 16** (App Router), **Tailwind CSS v4**, and **shadcn/ui** components.

**Page structure** (`app/page.tsx`): One page composed of stacked section components rendered in order — `Navigation`, `Hero`, `About`, `Projects`, `Experience` (exported from `resume.tsx`), `Photos`, `Contact`, `Footer`.

**Component locations:**
- `components/` — page section components (`hero.tsx`, `navigation.tsx`, `about.tsx`, `projects.tsx`, `resume.tsx`, `photos.tsx`, `contact.tsx`, `footer.tsx`)
- `components/ui/` — shadcn/ui primitives (Badge, Button, Card, Dialog, etc.)
- `app/layout.tsx` — metadata, JSON-LD structured data (Person, WebSite, Organization, ProfessionalService schemas)
- `app/page.tsx` — project-level JSON-LD (SoftwareApplication schemas)
- `app/robots.ts`, `app/sitemap.ts` — Next.js-generated `robots.txt` and `sitemap.xml`; both read `NEXT_PUBLIC_BASE_URL`
- `app/api/contact/route.ts` — POST handler using Resend to email `carlmattheweberhart@gmail.com`; requires `RESEND_API_KEY` env var. Spam checks: a hidden `website` honeypot, a 3-second minimum fill time (`elapsedMs`) and field validation. A Cloudflare WAF rule also blocks Tor from POSTing here. Leave Bot Fight Mode off, since it would challenge AI search agents

**Styling:** Tailwind CSS v4 with `tw-animate-css`. Dark mode is hard-coded (`<html className="dark">`). CSS variables for theming are defined in `app/globals.css`. A duplicate `styles/globals.css` exists but `app/globals.css` is the one imported by layout.

**Content is hardcoded** in components — no CMS. To update resume entries, projects, or personal info, edit the relevant component directly. Note: `lib/projects.ts` defines a `Project` type and array but is **not imported anywhere** — `components/projects.tsx` hardcodes its own project cards, and `app/page.tsx` hardcodes the JSON-LD separately. Changing `lib/projects.ts` has no effect; edit those two files instead (or wire up the data file if consolidating).

**Key config notes:**
- `next.config.mjs` has `typescript.ignoreBuildErrors: true` and `images.unoptimized: true`
- `NEXT_PUBLIC_BASE_URL` env var controls the canonical URL; falls back to `VERCEL_URL`, then `https://www.matteberhart.com`
- Resume PDF served as static file at `public/resume.pdf`
- Images in `public/images/` (project screenshots); personal photos in `public/` root
- Hosted on Cloudflare Workers: `vinext` builds the Next.js app and `cloudflare.config.ts` configures the Worker. Every secret must be declared there. Merging to `main` deploys; the check to wait for is `Workers Builds: matt-eberhart-portfolio`. The old Vercel project is disconnected from GitHub, so there are no Vercel builds, previews or statuses to wait for.
