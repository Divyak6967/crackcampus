# CrackTheCampus — Landing Page

A complete, production-ready marketing landing page for **CrackTheCampus**, a student
placement and aptitude test preparation platform. Built with **React (Vite)** and
**Tailwind CSS**, fully responsive, with first-class **dark mode** support.

![Tech](https://img.shields.io/badge/React-18-61dafb) ![Vite](https://img.shields.io/badge/Vite-5-646cff) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

---

## Overview

The page guides a prospective student from headline to enrollment through eight
sections — navbar, hero, features, animated statistics, courses/test series,
companies marquee, testimonials, and footer. Every section is responsive,
theme-aware, keyboard accessible, and animated on scroll.

The only third-party UI dependency is **lucide-react** for icons; all components,
layout, and animations are hand-built with Tailwind utility classes.

---

## Folder Structure

```
crackthecampus/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # React entry
    ├── App.jsx                 # Theme state + section composition
    ├── index.css               # Tailwind layers + reveal/marquee utilities
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx       # Hide-on-scroll, active link, mobile drawer
    │   │   └── Footer.jsx       # 4 link columns + socials + bottom bar
    │   ├── sections/
    │   │   ├── Hero.jsx         # Headline, CTAs, SVG illustration, blobs, stats
    │   │   ├── Features.jsx     # 6-card responsive grid
    │   │   ├── Statistics.jsx   # Count-up counters on scroll
    │   │   ├── Courses.jsx      # 6 course cards + loading skeleton
    │   │   ├── Companies.jsx    # Two-row opposite-direction marquee
    │   │   └── Testimonials.jsx # 3 testimonial cards w/ star ratings
    │   └── ui/
    │       ├── Button.jsx       # Variant/size button (renders a or button)
    │       ├── Card.jsx         # Hover-lift + glow surface
    │       ├── Badge.jsx        # Color-toned pill
    │       ├── Avatar.jsx       # Initials-based gradient circle
    │       ├── Logo.jsx         # Brand wordmark
    │       └── Reveal.jsx       # Scroll-triggered fade-up wrapper
    ├── data/
    │   ├── features.js
    │   ├── courses.js
    │   ├── testimonials.js
    │   └── companies.js
    └── hooks/
        ├── useScrollDirection.js     # Navbar hide/show + scrolled state
        ├── useCountUp.js             # rAF count-up animation
        └── useIntersectionObserver.js# Reveal + counter trigger
```

---

## Run Locally

Requires **Node.js 18+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Production build
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Tech Decisions & Assumptions

- **Vite + React 18** for a fast dev server and minimal config.
- **Tailwind CSS (class-based dark mode)** — the theme is toggled by adding/removing
  the `dark` class on `<html>`. Choice is persisted to `localStorage` and falls back
  to the OS `prefers-color-scheme` on first visit.
- **No component library** — only `lucide-react` for icons, as required. All UI
  primitives (`Button`, `Card`, `Badge`, `Avatar`) are custom and reusable.
- **Animations are CSS-first.** Reveal-on-scroll, count-up, marquee, and gradient
  blobs use Tailwind keyframes + the IntersectionObserver/`requestAnimationFrame`
  APIs rather than an animation library, keeping the bundle small.
- **Custom Tailwind theme** adds a `brand` (indigo) and `accent` (orange) palette,
  an `Inter` font family (loaded via Google Fonts in `index.html`), a `glow` shadow,
  and keyframes for `blob`, `marquee`, `float`, and `fade-up`.
- **Data is separated from presentation** under `src/data/` so copy can be edited
  without touching components — a stand-in for a future CMS/API.
- **Course cards simulate an async fetch** (900 ms) purely to demonstrate the
  loading skeleton; swap the `setTimeout` for a real request when wiring a backend.
- **Links are placeholders** (`#`) since there is no backend or routing layer.
- **`prefers-reduced-motion`** is honored globally — all animations collapse to
  near-instant for users who request reduced motion.

---

## Extra Features

Beyond the core spec:

- ♿ **Accessibility**: skip-to-content link, `role="navigation"`, every section
  uses `aria-labelledby` pointing at its heading, icon-only buttons have
  `aria-label`, decorative SVG/icons are `aria-hidden`, the marquee exposes a
  screen-reader-only company list, and the mobile drawer is a focus-trapping
  `role="dialog"` that closes on **Escape** and backdrop click.
- 🌗 **Persistent theme** with OS-preference detection.
- 🧭 **Active nav-link highlighting** driven by an IntersectionObserver spy.
- 🫥 **Navbar hides on scroll-down, reveals on scroll-up**, with a frosted
  backdrop once the page is scrolled.
- ✨ **Staggered reveal animations** across grids for a polished cascade.
- ⏱️ **Eased count-up counters** with thousands-separator formatting.
- ♻️ **Reduced-motion safe** and **keyboard navigable** throughout.
- 🖼️ **Hand-drawn SVG hero illustration** plus floating achievement badges.

---

## License

Provided as-is for demonstration purposes.
