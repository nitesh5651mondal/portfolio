# NITESH MONDAL — Portfolio

Animated developer portfolio for **Nitesh Mondal** — Cloud Computing · AI/ML Engineer · Software Development Engineer.

Near-black brutalist aesthetic, interactive particle portrait (built from the profile photo on a raw canvas engine), kinetic Anton typography, lenis smooth scrolling, framer-motion reveals, and a giant "LET'S BUILD SOMETHING" contact footer with live IST clock.

## Stack

- React (CRA + craco), Tailwind CSS
- framer-motion (reveals, micro-interactions, parallax)
- lenis (momentum scrolling)
- Raw `<canvas>` particle engine for the portrait
- 100% static — no backend needed

## Run locally

```bash
cd frontend
yarn install
yarn start
```

## Publish via GitHub Pages

1. Push this repo to GitHub.
2. Edit `frontend/package.json` → add your repo path: `"homepage": "https://<username>.github.io/<repo>"`.
3. The included workflow `.github/workflows/deploy.yml` builds and deploys `frontend/build` to GitHub Pages on every push to `main`.
4. In GitHub: **Settings → Pages → Source → GitHub Actions**.

## Publish via Vercel (recommended)

1. Push the repo to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Settings: **Root Directory = `frontend`**, framework **Create React App**, build `yarn build`, output `build`.
4. Deploy. Done.

## Customize

| What | Where |
|---|---|
| Contact links (GitHub/LinkedIn/phone/email) | `frontend/src/data/content.js` |
| Project descriptions, tags, live/demo links | `frontend/src/data/content.js` → `PROJECTS` (set `href` per project in `frontend/src/components/Projects.jsx`) |
| Profile photo | `frontend/src/assets/profile.png` |
| Skills, certifications, stats | `frontend/src/data/content.js` |
| Resume PDF | regenerate with `python3 scripts/gen_resume.py` (source of truth: same script) |
| Favicon / logo mark | `frontend/public/favicon.svg` |
