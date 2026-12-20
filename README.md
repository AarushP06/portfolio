# Aarush Patel — Portfolio

A security-console themed personal portfolio, built with **Next.js**, **TypeScript** and **Tailwind CSS**, and deployed on **Vercel** as a fully static site.

**Live site:** https://aarushp-dev.vercel.app

I'm a Computer Science Technology student at Champlain College Saint-Lambert (DEC, June 2027), heading to Concordia in Fall 2027 for cybersecurity or data science. This site shows my projects, experience and stack.

## Features

- **Interactive terminal**: type `help`, `whoami`, `ls projects`, `open <project>`, `skills`, `contact` or `resume`. Arrow keys recall earlier commands.
- **Network dot grid background**: dots glow and move aside around the cursor, a click sends a "ping" ripple, and soft pings fire on their own. It pauses off screen.
- **Project "case files"**: each project lists what I built, my role, the stack and the security decisions behind it.
- **Access badge**: my photo in a scanner frame that switches from a green tint to full colour on hover.
- **Decrypt text effect** on headings, a live Montréal clock, and a sidebar that tracks the current section.
- **Hidden challenge**: open the browser console, decode the flag and submit it in the terminal with `flag <answer>`.
- **Accessible**: respects "reduce motion", has keyboard-friendly navigation, and works on phones.

## Security

The site is static HTML, CSS and JavaScript, so there is no server or database to attack. `vercel.json` sends these security headers on every page:

- `Content-Security-Policy` (scripts, styles and fonts limited to the site itself; `frame-ancestors 'none'`)
- `Strict-Transport-Security` (HSTS with preload)
- `X-Frame-Options: DENY` and `X-Content-Type-Options: nosniff`
- `Referrer-Policy` and a restrictive `Permissions-Policy`

There are no trackers or analytics, and the fonts are self-hosted.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, Space Grotesk and JetBrains Mono |
| Animation | Canvas 2D and CSS, with no animation libraries |
| Hosting | Vercel |

## Project structure

```
src/
  app/
    layout.tsx           # fonts, metadata, page shell
    page.tsx             # all sections: hero, case files, experience, stack, contact
    globals.css          # theme colours, grid, scanlines, animations
  components/
    Shell.tsx            # interactive terminal
    InteractiveGrid.tsx  # network dot grid background
    IdBadge.tsx          # photo access badge
    DecryptedText.tsx    # scramble-to-text effect
    Sidebar.tsx          # navigation, status, live clock
    ConsoleEgg.tsx       # browser console challenge
  data/
    profile.ts           # ALL site content lives here
public/
  me.jpg                 # badge photo
vercel.json              # security headers
```

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Editing content

Projects, experience, skills, education, certifications and links are all in `src/data/profile.ts`, so updating the site doesn't mean touching the components.

The CVs are `public/resume.pdf` (English) and `public/resume-fr.pdf` (French). Their LaTeX sources are in `cv/`; rebuild them with `xelatex` and copy the PDFs into `public/`.

## Deployment

Every push to `main` is built and deployed by Vercel automatically.

## Contact

- Email: aarushpatel55823@gmail.com
- LinkedIn: [linkedin.com/in/aarup2006](https://www.linkedin.com/in/aarup2006/)
- GitHub: [@AarushP06](https://github.com/AarushP06)
