# Aarush Patel — portfolio

Security-console themed portfolio. Next.js (App Router) + TypeScript + Tailwind v4, exported as a static site.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Edit content
Everything (projects, experience, skills, links) is in `src/data/profile.ts`.
Lines marked `// VERIFY` are drafts — confirm or rewrite them before going live.
Put your CV at `public/resume.pdf`.

## Components (src/components)
- `DecryptedText.tsx` — scramble-to-text effect (replays on hover)
- `Shell.tsx` — interactive terminal (`help`, `ls projects`, `open <id>`, `skills`, `contact`, `resume`, `flag`)
- `Sidebar.tsx` — fixed nav with active-section tracking and a live Montréal clock
- `ConsoleEgg.tsx` — mini CTF: a base64 flag in the browser console, submitted in the terminal

## Deploy
Push to GitHub → import the repo on Vercel. `vercel.json` sets security headers
(CSP, HSTS, X-Frame-Options, etc.). After deploying, test the URL on securityheaders.com.
