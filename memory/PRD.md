# PRD — Nitesh Mondal Portfolio

## Original Problem Statement
"Make the best animated portfolio with graphics" for Nitesh Mondal (Cloud Computing | AI/ML Engineer | Software Development Engineer, Dhanbad, Jharkhand). Content supplied: full resume, contact links, profile photo, and a reference screen recording (dark minimal, huge uppercase type, particle portrait, bold graphics). User choices: dark near-black + techy cyan accent, static CTAs (GitHub Pages/Vercel), resume.pdf download.

## Round 2 Requests (2026-11-11, all delivered)
- Real GitHub (github.com/nitesh5651mondal) + LinkedIn wired everywhere; per-project repo links
- Availability: WORK (JOB) ● ACTIVE added beside INTERNSHIPS ● ACTIVE
- Gurukul AI image → tutoring photo (Unsplash)
- Quote band: "Maan lo toh sab theek Warna Sab Karab" (House Philosophy section)
- SDE expanded to Software Development Engineer everywhere (hero cycler, status strips, availability)
- Project cards no longer jump to GitHub: click → "COMPILING PROJECT_" 0→100% loader → detail modal (overview, how-it-works, key features, stack, outcome, VIEW ON GITHUB). CivicConnect + FaceRec details pulled from their real GitHub READMEs
- Technical Skills rows got the same cyan slide-fill hover as Certifications
- EST. 2003 → EST. 2007
- College name links to https://www.soa.ac.in

## Architecture
- Frontend-only static React (CRA + craco, Tailwind, framer-motion, lenis) — no backend needed
- `frontend/src/data/content.js` — single source of truth (content, links, project detail blocks)
- `frontend/src/components/ParticlePortrait.jsx` — canvas particle engine from profile photo
- `frontend/src/components/ProjectModal.jsx` — compiling loader + project detail overlay
- `frontend/src/components/QuoteBand.jsx` — philosophy quote strip
- `scripts/gen_resume.py` — regenerates `frontend/public/resume.pdf` (reportlab)
- `.github/workflows/deploy.yml` + README instructions for GitHub Pages / Vercel
- NM monogram SVG favicon

## User Personas
- Recruiters scanning for Cloud/AI-ML/SDE interns — projects with real detail, internship, certs, resume download
- Nitesh — publish himself via GitHub/Vercel, edit content in one data file

## Implemented (2026-11-11)
Preloader, lenis scroll, custom cursor, grain; hero (masked reveals, role cycler, particle portrait, parallax); about (bio, portrait, education w/ college link, terminal, stats); skills (7 rows w/ cyan fill hover + outline marquee); projects (bento grid → compiling loader → detail modals with real README content); experience (ShadowFox terminal + availability: internships & work/job active); certifications (5 rows, cyan hover); quote band; bottom marquee; contact footer (giant type, email pill + copy, LinkedIn/GitHub/phone/resume buttons, IST clock); resume.pdf; README + Pages workflow.

## Backlog (P0/P1/P2)
- P1: repo links for Gurukul AI + Car Price Prediction (currently point to profile) — set `repo` in content.js
- P1: certification rows → credential links when supplied
- P2: light-theme toggle, blog/dev-labs section, contact form (needs backend)

## Next Tasks
1. Add Gurukul/CarPrice repo URLs in content.js when pushed
2. Regenerate resume.pdf after content changes (python3 scripts/gen_resume.py)
3. On first Deploy: verify content on the live site
