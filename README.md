# Anirudh M – 3D Developer Portfolio

A personal developer portfolio for **Anirudh M**, adapted in place from the existing 3D interactive portfolio template originally created by Txema Albero. The application presents Anirudh's profile, experience, technical skills, and projects through a responsive Next.js interface with an interactive 3D keyboard.

## Overview

This repository contains the portfolio application itself, not a redesign proposal. The site includes:

- A hero section with Anirudh's introduction, CV link, contact call-to-action, and social links.
- A technology stack section built around a 3D mechanical keyboard.
- An experience section with a detailed role card.
- Four separate project sections with cards and detail modals.
- A contact section with email and social actions.
- English and Tamil (தமிழ்) copy, with English as the default language.

Project descriptions, stacks, and experience content come from the arrays in [`app/page.tsx`](app/page.tsx). Shared UI copy and keyboard taglines are stored in [`lib/i18n.ts`](lib/i18n.ts).

## Features

- **Interactive 3D keyboard** — [`components/FrozenKeyboard.tsx`](components/FrozenKeyboard.tsx) renders a keyboard with React Three Fiber, drei, and Three.js. The 15 keycaps use icons from [`lib/skills.ts`](lib/skills.ts). Hovering a key in the Tech Stack section presses it, plays a short click through Web Audio using the bundled switch samples, and displays the technology name and its localized tagline in 3D. On mobile, the keyboard appears in the hero and supports tapping; the Tech Stack section shows a static skills grid with the same taglines.
- **Scroll-reactive scene** — The keyboard moves and rotates between sections, highlights keys associated with active projects, performs a spin between project sections, and uses a subtle idle key bob in the contact section.
- **Responsive layout** — Desktop uses a fixed background canvas, sticky section headings, alternating project cards, and a dot navigation rail. Mobile uses a shorter hero canvas, a static skills grid, and normal stacked sections.
- **English / Tamil switching** — A header toggle (`EN | தமிழ்`) switches copy through the custom i18n layer. The selected language is stored in `localStorage` and applied to the document language before hydration. Tamil typography uses **Noto Sans Tamil** loaded via `next/font/google`.
- **Seasonal themes** — Winter, spring, summer, and autumn palettes are available from the header. Themes update CSS custom properties, the 3D keyboard, and the particle background; the selection is persisted in `localStorage`.
- **Project cards and modals** — Each project card has a number, badge, short description, technology chips, and a **View more** button. The modal shows a longer description, the full stack, and a carousel. No project media is currently configured, so the carousel displays three placeholder slides. The modal closes with the close button, Escape, or a backdrop click, and pauses smooth scrolling while open.
- **Experience and contact sections** — The experience card lists role, company, period, location, summary, bullets, and stack chips. The contact section provides copy-email and mailto actions plus GitHub and LinkedIn links.
- **CV access** — The hero CV button opens `/cv_en.pdf` in a new tab.
- **Motion and navigation** — Lenis provides smooth scrolling; IntersectionObserver drives reveal animations and section tracking; the site also includes a scroll-progress bar, custom cursor halo, magnetic buttons, and a canvas particle background.
- **Security headers** — [`next.config.ts`](next.config.ts) configures HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` for all routes.

## Technology stack

Versions below are declared in [`package.json`](package.json) and [`package-lock.json`](package-lock.json).

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript 5 |
| 3D | React Three Fiber 9, @react-three/drei 10, Three.js 0.184 |
| Styling | Tailwind CSS 4 with PostCSS |
| Icons | Simple Icons 16 |
| Smooth scrolling | Lenis 1.3 |
| Fonts | Geist and Geist Mono through `next/font/google` |
| Linting | ESLint 9 with `eslint-config-next` |
| Build | Next.js standalone output; Docker multi-stage build |

The container build uses Node.js 22 and npm. No environment variables or credentials are required by the source.

## Projects

The following entries reflect the copy and stacks currently displayed by the portfolio in [`app/page.tsx`](app/page.tsx):

### 1. ArcPilot

**Category:** Cloud Deployment Platform / Developer Infrastructure

**Displayed stack:** TypeScript, React, Node.js, Express, MongoDB, Redis, BullMQ, Docker, GitHub Actions, GitHub Apps, GitHub Container Registry (GHCR), AWS EC2, Caddy, mTLS.

An independently developed cloud deployment platform split into two repositories: **Launchpad** (`https://github.com/Anirudhm44/arcpilot-frontend`) and **Cedar** (`https://github.com/Anirudhm44/arcpilot-backend`). It imports GitHub repositories, reviews source code and build results, and deploys verified container images to private runtime nodes. Implemented and exercised locally with fixture boundaries for GitHub, GHCR, and EC2; live production acceptance remains open.

### 2. Pre-Launch Security Toolkit

**Category:** Application Security / Developer Tools

**Repository:** <https://github.com/Anirudhm44/prelaunch-security-toolkit>

An AI-assisted application security assessment toolkit with structured security prompts, checks covering common application security concerns, and a report-oriented review workflow. Exact repository technology stack and check/test counts are not asserted until verified directly in the repository.

### 3. GatePass Management System

**Category:** Business Process Automation / Microsoft Power Platform (Personal Portfolio Project)

**Displayed stack:** Microsoft Power Apps, Microsoft Power Automate, Microsoft SharePoint, Microsoft Power BI, Microsoft Teams, Microsoft Outlook.

Centralized Microsoft Power Platform application digitizing Inward (IGP), Returnable (RGP), and Non-Returnable (NRGP) gate pass requests, approvals, reminders, and reporting. Originated during an internship at Prodapt Solutions and showcased in the main Projects section with explicit Team Lead permission. No confidential company data or proprietary materials are disclosed.

### 4. ESP32-Based Industrial CO₂ Capture Prototype Using an Activated Carbon Filter and Automated Airflow Control

**Category:** Embedded Systems / IoT / Research Project

**Displayed stack:** ESP32, Embedded C, NDIR CO₂ Sensor, Activated Carbon Filter, OLED Display, Relay Module, Solenoid Valve, DC Fans, Power Electronics, Sensor Integration.

An experimental ESP32-based prototype integrating an activated carbon filter, automated inlet/outlet airflow control, and real-time NDIR CO₂ outlet monitoring on an OLED display. Described strictly as an experimental research prototype without claiming validated industrial capture efficiency.

## Getting started

### Prerequisites

- Node.js 22, as used by the container build
- npm

### Installation

```bash
# From the project root
npm ci
```

`npm install` may also be used when updating dependencies.

### Development server

```bash
npm run dev
```

Open <http://localhost:3000> in your browser.

### Production build

```bash
npm run build
# If Turbopack hits a local loopback IPC restriction, use webpack:
npx next build --webpack
npm start
```

`next.config.ts` sets `output: "standalone"` for the production container; Next.js may print a warning when `npm start` is used locally (use `node .next/standalone/server.js` for the standalone bundle).

### Linting

```bash
npm run lint
```

Runs ESLint with the repository's Next.js configuration.

## Project structure

```text
.
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── opengraph-image.alt.txt
│   ├── opengraph-image.png
│   ├── twitter-image.alt.txt
│   └── twitter-image.png
├── components/
│   ├── Carousel.tsx
│   ├── CopyEmail.tsx
│   ├── CustomCursor.tsx
│   ├── FrozenBackground.tsx
│   ├── FrozenKeyboard.tsx
│   ├── LanguagePicker.tsx
│   ├── LanguageProvider.tsx
│   ├── MagneticTargets.tsx
│   ├── ProjectModal.tsx
│   ├── Reveal.tsx
│   ├── ScrollProgress.tsx
│   ├── SeasonPicker.tsx
│   ├── SeasonProvider.tsx
│   ├── SectionNav.tsx
│   └── smooth-scroll.tsx
├── lib/
│   ├── i18n.ts
│   ├── seasons.ts
│   ├── skills.ts
│   └── useIsMobile.ts
├── public/
│   ├── cv.pdf
│   ├── cv_en.pdf
│   ├── fonts/
│   ├── projects/
│   └── sounds/
├── .dockerignore
├── .gitignore
├── Dockerfile
├── LICENSE
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

The checked-in images under `public/projects/` are template assets and are not referenced by the current project entries.

## Customization

- **Profile, hero, experience, email, and projects:** edit the local content and data arrays in [`app/page.tsx`](app/page.tsx). Project entries support number, localized name, short and long descriptions, stack chips, badge, highlights, alignment, and section id. The modal also supports optional `url`, `github`, and `media` fields, but the current entries do not set them.
- **Project media:** place assets under `public/` and add their paths to a project entry's `media` array. Until then, [`components/Carousel.tsx`](components/Carousel.tsx) renders placeholder slides. Modal presentation is in [`components/ProjectModal.tsx`](components/ProjectModal.tsx).
- **Skills and keyboard:** change technology names, icons, and order in [`lib/skills.ts`](lib/skills.ts). Change their short descriptions under `keyboard.taglines` in [`lib/i18n.ts`](lib/i18n.ts). The 3D behaviour is in [`components/FrozenKeyboard.tsx`](components/FrozenKeyboard.tsx).
- **Themes:** seasonal CSS variables are in [`app/globals.css`](app/globals.css); canvas and keyboard palette values are in [`lib/seasons.ts`](lib/seasons.ts). The picker is [`components/SeasonPicker.tsx`](components/SeasonPicker.tsx).
- **Languages:** the dictionary, supported languages, and default language are in [`lib/i18n.ts`](lib/i18n.ts). Persistence and document-language handling are in [`components/LanguageProvider.tsx`](components/LanguageProvider.tsx).
- **CV files:** replace [`public/cv.pdf`](public/cv.pdf) and [`public/cv_en.pdf`](public/cv_en.pdf). The language-aware link is in [`app/page.tsx`](app/page.tsx).
- **Metadata and social previews:** update [`app/layout.tsx`](app/layout.tsx) and the Open Graph / Twitter image and alt-text files in `app/`.

## Deployment

The repository includes a multi-stage [`Dockerfile`](Dockerfile) that installs dependencies with `npm ci`, builds the standalone Next.js output, and runs `node server.js` as a non-root user on port 3000. A health check is included.

```bash
docker build -t 3d-portfolio .
docker run -p 3000:3000 3d-portfolio
```

No other platform-specific deployment configuration is included. Deployment to a particular host depends on that platform.

## License and attribution

The portfolio content and authorship are Anirudh M's. The UI is adapted from the original 3D portfolio template by **Txema Albero** ([original template repository](https://github.com/Txemalon/3d-portfolio)).

The original template's license is preserved unchanged in [`LICENSE`](LICENSE): MIT License, Copyright (c) 2026 Jose Maria Albero Belamendia.

## Author

**Anirudh M**

- GitHub: https://github.com/Anirudhm44
- LinkedIn: https://linkedin.com/in/anirudhm4
