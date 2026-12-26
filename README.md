# Ved Sharma — Portfolio

Personal portfolio for **Ved Sharma**, a Computer Engineering student building production web, AI, and fintech systems.

**Live sites**

- Primary: [vedresume.vercel.app](https://vedresume.vercel.app/)
- GitHub Pages: [destroyerved.github.io/Resume](https://destroyerved.github.io/Resume/)

## What's inside

- Seven featured projects: ADAS Globus CRM, VeinzPay, OrbitDesk, Veinz.Co, Domin8r, Alexia, and Inventra
- An archive of earlier hackathon and side projects
- Responsive layout with a mobile navigation menu
- Scroll-driven motion, a typewriter intro, and a custom social preview image
- SEO metadata, structured data, sitemap, and robots.txt

## Tech stack

- React 19 + TypeScript
- Tailwind CSS v4
- Vite 6
- Motion (animations)
- Lucide (icons)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run preview
```

## Deployment

- **Vercel** — the primary deployment, built from `main`.
- **GitHub Pages** — deployed automatically by `.github/workflows/deploy.yml` on every push to `main`. The Vite base is relative (`./`), so the same build works at the root domain and under the `/Resume/` project path.
