# Ghulam Mustafa & GM Labs — Dual-Brand Platform

Production Next.js 15 platform powering both the personal engineering portfolio (**[`ghulam-mustafa.com`](https://ghulam-mustafa.com)**) and the boutique software & autonomous AI studio **GM Labs** (**[`agency.ghulam-mustafa.com`](https://agency.ghulam-mustafa.com)**) from a single codebase.

---

## Live Endpoints

- **Personal Portfolio:** [https://ghulam-mustafa.com](https://ghulam-mustafa.com)
- **GM Labs Agency Storefront:** [https://agency.ghulam-mustafa.com](https://agency.ghulam-mustafa.com)
- **JSON Resume API (CORS-enabled):** [https://ghulam-mustafa.com/api/v1/resume](https://ghulam-mustafa.com/api/v1/resume)
- **Terminal / CLI Card:** `curl https://ghulam-mustafa.com`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router & Middleware Subdomain Routing) |
| Language | TypeScript |
| Styling | TailwindCSS v4 (Multi-theme CSS variables) |
| Animations | Framer Motion |
| OG Image | `next/og` |
| Deployment | Vercel + Cloudflare DNS |

---

## Architecture Highlights

- **Subdomain Separation (`src/middleware.ts`):** Routes `agency.ghulam-mustafa.com` cleanly to `/agency/*` with dedicated sitemaps (`/api/agency-sitemap`), `robots.txt` (`/api/agency-robots`), and `PortfolioShell` isolation so personal and commercial branding never collide.
- **AEO & SEO Structured Data:** Explicit bot permissions (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), JSON-LD (`Person`, `ProfessionalService`, `SoftwareApplication`, `Service`, `FAQPage`), and programmatic `/services/[slug]` and `/projects/[slug]` routes.
- **Commercial Readiness:** Dedicated `/agency/terms` (100% IP transfer, 30-day warranty, digital delivery, 5–10 day refund SLA) and `/agency/privacy` (GDPR/CCPA, zero public AI training guarantee).
- **Theme System:** Multi-theme switcher on the personal portfolio alongside a dark-first enterprise interface for GM Labs.

---

## Project Structure

```text
src/
├── middleware.ts                 # Subdomain routing (agency.*) & CLI detection
├── app/
│   ├── page.tsx                  # Personal portfolio homepage
│   ├── about/                    # Engineering track record & background
│   ├── projects/[slug]/          # Production & R&D case studies
│   ├── services/[slug]/          # Programmatic SEO & AEO service pages
│   ├── agency/                   # GM Labs storefront, /terms, /privacy
│   ├── for/[company]/            # Custom client proposal pages
│   ├── audit/[domain]/           # Technical performance audit pages
│   └── api/                      # /api/v1/resume, /api/cli, agency SEO routes
├── components/
│   ├── layout/                   # PortfolioShell, SiteHeader, Footer
│   └── ui/                       # Shared UI primitives & forms
├── data/
│   ├── portfolioData.tsx         # Portfolio case studies, experience & skills
│   ├── seoServices.tsx           # Programmatic service pages & FAQs
│   └── agencyData.ts             # GM Labs positioning, models, stack & FAQs
└── sections/                     # Modular homepage sections
```

---

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Typecheck & lint
npx tsc --noEmit && npm run lint

# Production build
npm run build && npm start
```

---

## Contact

- **Email:** hello@ghulam-mustafa.com
- **GM Labs:** [agency.ghulam-mustafa.com](https://agency.ghulam-mustafa.com)
- **LinkedIn:** [linkedin.com/in/ghulam909](https://www.linkedin.com/in/ghulam909)
- **GitHub:** [github.com/GhulamMustufa](https://github.com/GhulamMustufa)
