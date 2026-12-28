# Matt Moniz – Portfolio & Handyman Services (`mattmoniz.io`)

Personal software developer portfolio and South Shore MA handyman showcase built with React, Vite, Tailwind CSS, Netlify Functions, and automated GitHub Actions workflows.

## Routes

- `/` — Software Developer Portfolio (About, Work Experience, Projects, Contact)
- `/handyman` — Handyman & Custom Carpentry Showcase (searchable/filterable gallery, before/after comparison slider, shareable `?project=<id>` links, estimate inquiry form)
- `/handyman/admin` — Google SSO-protected Admin Portal for curating, reordering, and publishing handyman projects directly to GitHub/Netlify

## Scripts

```bash
npm run dev            # Start local Vite dev server (includes local admin API middleware)
npm run build          # Production build to dist/
npm run preview        # Preview production build locally
npm run lint           # Run ESLint across src/, scripts/, and netlify/functions/
npm run sync-photos    # Stage new photos from the shared Google Photos album
npm run security-scan  # Run SAST, secrets, header, and live production endpoint audit
```

## Environment Variables

### Client (`VITE_*`)
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY_ID`
- `VITE_GOOGLE_CLIENT_ID`

### Netlify Function (`netlify/functions/handyman-admin.js`)
- `GITHUB_TOKEN` — GitHub token with repo contents write access for publishing `src/data/*.json`
- `ADMIN_SESSION_SECRET` — Secret key for HMAC-SHA256 signed session tokens (recommended separate from `GITHUB_TOKEN`)
- `ADMIN_ALLOWED_EMAIL` — Authorized Google SSO admin email

## Automated Workflows (`.github/workflows/`)

- **`security-watchdog.yml`**: Runs on push, PR, and every 6 hours — executes `scripts/security-watchdog.js --live` (SAST, secret scanning, admin hardening, live HTTP headers, and forged-token penetration test) plus `npm audit --omit=dev --audit-level=critical`.
- **`sync-photos.yml`**: Runs every 6 hours — scans the shared Google Photos cloud album and stages newly discovered photos into `src/data/stagedProjects.json` for review in `/handyman/admin`.
