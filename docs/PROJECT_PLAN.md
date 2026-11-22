# Personal Portfolio Website — Project Plan

> **IT / Web Developer Portfolio** | Astro 5 · TypeScript · Tailwind CSS v4 · Vercel

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack & Dependency Rationale](#2-technology-stack--dependency-rationale)
3. [Folder Structure](#3-folder-structure)
4. [Pages & Routing Map](#4-pages--routing-map)
5. [Component Architecture](#5-component-architecture)
6. [Content Collections Schema](#6-content-collections-schema)
7. [Data Files Schema](#7-data-files-schema)
8. [Design System Tokens](#8-design-system-tokens)
9. [SEO & Performance Strategy](#9-seo--performance-strategy)
10. [Deployment Strategy](#10-deployment-strategy)
11. [Implementation Phases](#11-implementation-phases)
12. [Potential Technical Issues & Mitigations](#12-potential-technical-issues--mitigations)
13. [Quality Assurance Checklist](#13-quality-assurance-checklist)

---

## 1. Project Overview

A fully static, multi-page personal portfolio website for an IT / Web Developer, built with modern tooling and zero backend dependencies. All content is managed through Markdown files (Astro Content Collections) and TypeScript data files, making future updates straightforward without touching component code.

**Key goals:**
- Fast, accessible, and SEO-friendly static site
- Modern minimalist design with professional appearance
- Easily maintainable content via Markdown and TypeScript data files
- Zero backend, zero database, zero authentication

---

## 2. Technology Stack & Dependency Rationale

### Core Framework

| Package | Version | Role |
|---|---|---|
| `astro` | `^5.x` (latest stable) | Static Site Generator & framework |
| `typescript` | bundled with Astro | Strict type checking across all files |

**Why Astro 5?** Astro 5 ships the new **Content Layer API** (type-safe Content Collections 2.0), native **View Transitions**, and full Vite 6 integration. It generates zero-JS static HTML by default—ideal for a portfolio site.

### Styling

| Package | Role |
|---|---|
| `tailwindcss` | Utility-first CSS framework (v4) |
| `@tailwindcss/vite` | Official Vite plugin for Tailwind v4 (replaces deprecated `@astrojs/tailwind`) |

**Why `@tailwindcss/vite` instead of `@astrojs/tailwind`?**  
Tailwind CSS v4 ships a new CSS-first configuration system. The old `@astrojs/tailwind` Astro integration is deprecated for v4. The correct approach is to use the official `@tailwindcss/vite` Vite plugin, which Astro natively supports via its `vite.plugins` config key. Tailwind v4 configuration lives entirely in `src/styles/global.css` using CSS `@theme` blocks.

### Icons

| Package | Role |
|---|---|
| `@lucide/astro` | Lucide icon components as native `.astro` components |

**Why `@lucide/astro`?** Renders tree-shakable inline SVGs with zero client-side JavaScript. No runtime overhead.

### Content

| Mechanism | Role |
|---|---|
| Astro Content Collections | Type-safe Markdown/MDX management for Projects |
| TypeScript data files (`src/data/`) | Profile, skills, experience, certificates, nav links |

### Development Tools

| Package | Role |
|---|---|
| `@astrojs/sitemap` | Auto-generates `sitemap.xml` on build |
| `sharp` | Image optimization for Astro's `<Image />` component |

> **No React, no Next.js, no large UI libraries.** Only Astro's `.astro` components are used.

---

## 3. Folder Structure

```
portfolio/
├── docs/
│   └── PROJECT_PLAN.md           # This document
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── cv/
│   │   └── resume.pdf            # Downloadable CV placeholder
│   └── images/
│       ├── profile/
│       │   └── avatar.jpg        # Profile photo placeholder
│       ├── projects/             # Project thumbnails & screenshots
│       └── certificates/         # Certificate images
├── src/
│   ├── assets/                   # Processed assets (via astro:assets)
│   │   └── images/
│   │       └── og-default.png    # Default Open Graph image
│   ├── components/
│   │   ├── ui/                   # Primitive reusable components
│   │   │   ├── Button.astro
│   │   │   ├── SectionHeading.astro
│   │   │   ├── Badge.astro
│   │   │   └── Tag.astro
│   │   ├── layout/               # Layout-level components
│   │   │   ├── Navbar.astro
│   │   │   ├── Footer.astro
│   │   │   └── MobileMenu.astro
│   │   ├── home/                 # Page-specific sections
│   │   │   ├── HeroSection.astro
│   │   │   ├── FeaturedProjects.astro
│   │   │   ├── SkillsOverview.astro
│   │   │   └── ContactCTA.astro
│   │   ├── projects/
│   │   │   ├── ProjectCard.astro
│   │   │   ├── ProjectGrid.astro
│   │   │   └── ProjectFilter.astro
│   │   ├── skills/
│   │   │   └── SkillCard.astro
│   │   ├── experience/
│   │   │   ├── TimelineItem.astro
│   │   │   └── Timeline.astro
│   │   └── certificates/
│   │       └── CertificateCard.astro
│   ├── content/
│   │   ├── config.ts             # Content Collections schema definitions
│   │   └── projects/             # One .md file per project
│   │       └── example-project.md
│   ├── data/                     # Structured TypeScript data files
│   │   ├── profile.ts            # Name, bio, social links, CV URL
│   │   ├── skills.ts             # Skills grouped by category
│   │   ├── experience.ts         # Work, internship, org, freelance, education
│   │   ├── certificates.ts       # Certificate list
│   │   └── navigation.ts         # Nav links & metadata
│   ├── layouts/
│   │   └── BaseLayout.astro      # Shared HTML shell: head, navbar, footer, SEO
│   ├── pages/
│   │   ├── index.astro           # / (Home)
│   │   ├── about.astro           # /about
│   │   ├── skills.astro          # /skills
│   │   ├── projects/
│   │   │   ├── index.astro       # /projects (grid + filter)
│   │   │   └── [slug].astro      # /projects/[slug] (dynamic detail)
│   │   ├── experience.astro      # /experience
│   │   ├── certificates.astro    # /certificates
│   │   ├── contact.astro         # /contact
│   │   └── 404.astro             # Custom 404 page
│   ├── styles/
│   │   └── global.css            # Tailwind v4 @import + @theme design tokens
│   └── types/
│       └── index.ts              # Shared TypeScript interfaces and types
├── astro.config.mjs              # Astro configuration
├── tsconfig.json                 # TypeScript strict config
├── .gitignore
└── README.md
```

---

## 4. Pages & Routing Map

| Route | File | Rendering | Description |
|---|---|---|---|
| `/` | `pages/index.astro` | SSG | Home — Hero, Featured Projects, Skills overview, CTA |
| `/about` | `pages/about.astro` | SSG | Profile, background, education, interests |
| `/skills` | `pages/skills.astro` | SSG | Grouped skill cards |
| `/projects` | `pages/projects/index.astro` | SSG | Responsive grid + category filter |
| `/projects/[slug]` | `pages/projects/[slug].astro` | SSG | Dynamic project detail via Content Collections |
| `/experience` | `pages/experience.astro` | SSG | Professional timeline |
| `/certificates` | `pages/certificates.astro` | SSG | Certificate card grid |
| `/contact` | `pages/contact.astro` | SSG | Contact info, socials, CV download |
| `/404` | `pages/404.astro` | SSG | Custom 404 page |

All routes are **statically generated** at build time — no server runtime required.

---

## 5. Component Architecture

### BaseLayout (`layouts/BaseLayout.astro`)

Wraps every page. Accepts the following props:

```typescript
interface Props {
  title: string;         // Page-specific title (auto-appended with site name)
  description: string;   // Meta description
  ogImage?: string;      // Open Graph image URL
  canonicalURL?: string; // Canonical URL override
}
```

Renders:
- `<head>` with all SEO meta tags (title, description, OG, canonical)
- `<Navbar>` (sticky, with active state)
- `<slot />` (page content)
- `<Footer>`

### Navbar (`components/layout/Navbar.astro`)

- Sticky top bar with logo/name + navigation links
- Active link highlighting via `Astro.url.pathname`
- Hamburger button that toggles `<MobileMenu>` (minimal vanilla JS)
- No external JS libraries

### ProjectFilter (`components/projects/ProjectFilter.astro`)

- Renders category filter buttons
- Uses minimal vanilla JS (data attributes on cards) to show/hide cards
- No framework JS needed — pure DOM manipulation
- Accessible with keyboard navigation

### UI Components

| Component | Props | Purpose |
|---|---|---|
| `Button.astro` | `href`, `variant`, `size`, `external` | Reusable CTA button |
| `SectionHeading.astro` | `title`, `subtitle` | Consistent section headers |
| `Badge.astro` | `label` | Inline tech stack badge |
| `Tag.astro` | `label`, `color` | Category tag |
| `ProjectCard.astro` | `project` (typed) | Project card with links |
| `SkillCard.astro` | `skill` (typed) | Skill with proficiency |
| `CertificateCard.astro` | `certificate` (typed) | Certificate with preview |
| `TimelineItem.astro` | `item` (typed) | Single timeline entry |

---

## 6. Content Collections Schema

Defined in `src/content/config.ts`:

```typescript
// projects collection
{
  title: string;
  description: string;         // Short description for card
  category: string;            // "Web App" | "Mobile" | "API" | "Tool" | etc.
  thumbnail: image();          // Astro image helper (optimized)
  technologies: string[];      // ["Astro", "TypeScript", ...]
  liveUrl?: string;            // Optional live demo URL
  githubUrl?: string;          // Optional GitHub URL
  featured: boolean;           // Show on homepage
  publishDate: date;
  status: "completed" | "in-progress" | "archived";
}
```

**Project detail body** (Markdown): Full prose with headings for Overview, Background, Problem Statement, Objectives, Solution, Development Process, Challenges, Results.

---

## 7. Data Files Schema

### `src/data/profile.ts`

```typescript
export const profile = {
  name: "[Your Name]",
  title: "[Your Title]",           // e.g., "Full Stack Web Developer"
  bio: "[Short bio placeholder]",
  email: "[email@example.com]",
  github: "https://github.com/[username]",
  linkedin: "https://linkedin.com/in/[username]",
  cvUrl: "/cv/resume.pdf",
  location: "[City, Country]",
  avatarUrl: "/images/profile/avatar.jpg",
  // Additional social links...
};
```

### `src/data/skills.ts`

```typescript
export interface Skill {
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  icon?: string;   // Icon name from @lucide/astro or simple text
}

export interface SkillCategory {
  category: "Frontend Development" | "Backend Development" | "Database"
           | "Programming Languages" | "Development Tools" | "Design Tools";
  skills: Skill[];
}
```

### `src/data/experience.ts`

```typescript
export interface ExperienceItem {
  type: "work" | "internship" | "organization" | "freelance" | "education";
  title: string;
  organization: string;
  location?: string;
  startDate: string;    // "YYYY-MM" format
  endDate?: string;     // "YYYY-MM" or undefined for current
  current: boolean;
  description: string;
  highlights?: string[];
}
```

### `src/data/certificates.ts`

```typescript
export interface Certificate {
  name: string;
  issuer: string;
  issueDate: string;        // "YYYY-MM"
  expiryDate?: string;
  credentialUrl?: string;   // Verification link
  imageUrl?: string;        // Certificate image in /public/images/certificates/
  category?: string;        // "Cloud" | "Development" | "Design" | etc.
}
```

---

## 8. Design System Tokens

Defined in `src/styles/global.css` using Tailwind CSS v4's `@theme` block:

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-background: #f8f9fa;      /* Off-white background */
  --color-surface: #ffffff;          /* Card/component surface */
  --color-border: #e5e7eb;           /* Subtle border */
  --color-text-primary: #1a1a2e;     /* Dark charcoal */
  --color-text-secondary: #6b7280;   /* Muted text */
  --color-accent: #4f46e5;           /* Indigo accent */
  --color-accent-hover: #4338ca;     /* Accent hover state */

  /* Typography */
  --font-family-sans: "Inter", "Geist", system-ui, sans-serif;
  --font-size-base: 1rem;

  /* Spacing & Radius */
  --radius-card: 12px;
  --radius-button: 8px;
  --radius-lg: 16px;

  /* Shadows */
  --shadow-card: 0 1px 3px 0 rgb(0 0 0 / 0.08);
  --shadow-hover: 0 4px 12px 0 rgb(0 0 0 / 0.10);
}
```

---

## 9. SEO & Performance Strategy

### Per-Page SEO (via BaseLayout props)

- Unique `<title>` — `"{Page Title} | {Site Name}"`
- `<meta name="description" content="...">` — unique per page
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- `<link rel="canonical">` — absolute URL per page

### Site-Level SEO

- **Sitemap**: Auto-generated by `@astrojs/sitemap` integration
- **robots.txt**: Manually maintained in `public/robots.txt`
- **Semantic HTML**: Proper `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, heading hierarchy (`h1`→`h2`→`h3`)

### Performance

- **Zero client JS by default** — Astro ships no JavaScript unless explicitly required
- **Image optimization** — Astro `<Image />` with `sharp` for WebP conversion, responsive sizes, and lazy loading
- **CSS** — Tailwind v4 purges unused styles at build time
- **Font loading** — Google Fonts/Bunny Fonts with `font-display: swap` and `preload`
- **Project filter** — vanilla JS with `data-` attributes, no framework overhead

---

## 10. Deployment Strategy

### Vercel

1. Push project to GitHub
2. Import repository in Vercel dashboard
3. Framework preset: **Astro** (auto-detected)
4. Build command: `astro build`
5. Output directory: `dist/`
6. No environment variables required (fully static)

### Git Workflow

- `main` branch → production (Vercel auto-deploys)
- Branch per feature for iterative development

---

## 11. Implementation Phases

| Phase | Description | Key Deliverables |
|---|---|---|
| **1** | ✅ Analysis & Architecture | This document |
| **2** | Project initialization | Astro scaffold, all dependencies installed, `tsconfig.json` |
| **3** | Tailwind & design tokens | `global.css` with `@theme`, font imports |
| **4** | Layouts & shared components | `BaseLayout`, `Navbar`, `Footer`, `Button`, `SectionHeading` |
| **5** | All pages (static content) | All 9 pages with real layout and placeholder content |
| **6** | Content Collections & dynamic routing | `config.ts`, sample projects, `[slug].astro` |
| **7** | Interactive features | Mobile menu, project filter (vanilla JS) |
| **8** | SEO, a11y & image optimization | Meta tags, sitemap, `<Image>`, alt text, focus states |
| **9** | QA & browser testing | `astro check`, `astro build`, route verification |
| **10** | Deployment prep | README, `.gitignore`, push to GitHub, Vercel setup |

---

## 12. Potential Technical Issues & Mitigations

| Issue | Risk | Mitigation |
|---|---|---|
| **Tailwind v4 config differs from v3** | Medium | Use `@tailwindcss/vite` plugin (not deprecated `@astrojs/tailwind`); configure design tokens in CSS `@theme` block, not `tailwind.config.js` |
| **`@lucide/astro` large icon bundle** | Low | Import icons individually by path (`@lucide/astro/icons/icon-name`) to enable tree-shaking |
| **Astro 5 Content Layer API (new syntax)** | Medium | Use `defineCollection()` + `z` schema from `astro:content`; Astro 5 uses `loader` API — ensure correct schema definition |
| **Image optimization in `public/` vs `src/assets/`** | Low | Only images imported via `src/assets/` get Astro's `<Image>` optimization; raw `public/` images skip processing — keep thumbnails in `src/assets/` |
| **Project filter without React/JS frameworks** | Low | Implement using vanilla JS with `data-category` attributes and CSS `hidden` class toggling — fully functional with ~20 lines of JS |
| **TypeScript strict mode errors** | Low | Enable `strict: true` in `tsconfig.json`; type all component props and data interfaces explicitly |
| **Mobile nav accessibility** | Low | Use `aria-expanded`, `aria-controls`, `aria-label` on hamburger button; trap focus in open mobile menu |
| **Sitemap not including dynamic routes** | Medium | Pass `customPages` or verify `@astrojs/sitemap` auto-crawls `getStaticPaths()` output — test after build |
| **CV download (PDF)** | Low | Place `resume.pdf` in `public/cv/`; use standard `<a href="/cv/resume.pdf" download>` — no special config needed |
| **Font loading performance** | Low | Use `<link rel="preconnect">` and `<link rel="preload">` for font files; set `font-display: swap` |

---

## 13. Quality Assurance Checklist

```
TypeScript & Build
[ ] npx astro check — zero errors
[ ] npx tsc --noEmit — zero errors
[ ] npx astro build — successful production build
[ ] No unused imports or variables

Navigation & Routing
[ ] All 9 internal routes resolve correctly (/about, /skills, /projects, /experience, /certificates, /contact)
[ ] Dynamic /projects/[slug] routes work for all project entries
[ ] 404 page displays for unknown routes
[ ] Active nav state highlights correct link on each page
[ ] Navbar links work on mobile menu

Functionality
[ ] Project category filter hides/shows cards correctly
[ ] "View All" (or "All") filter shows all projects
[ ] CV download link triggers file download
[ ] Email mailto link opens mail client
[ ] All external links (GitHub, LinkedIn) open in new tab with rel="noopener noreferrer"
[ ] Featured projects appear on homepage

Responsive Design
[ ] Desktop layout (≥1280px) — no overflow, proper grid
[ ] Laptop layout (≥1024px) — correct column counts
[ ] Tablet layout (≥768px) — 2-column grids, stacked hero
[ ] Mobile layout (<640px) — single column, mobile menu works

Accessibility
[ ] Tab through all interactive elements — focus visible
[ ] Hamburger button has aria-label, aria-expanded
[ ] All images have descriptive alt text
[ ] Heading hierarchy correct per page (h1 → h2 → h3)
[ ] Color contrast ratio ≥ 4.5:1 for body text
[ ] Skip-to-content link present

SEO
[ ] Each page has unique <title> and <meta description>
[ ] Open Graph tags present on all pages
[ ] Canonical URL set per page
[ ] /sitemap-index.xml accessible after build
[ ] /robots.txt accessible

Performance
[ ] No unused JavaScript bundles
[ ] Images served as WebP with correct dimensions
[ ] No layout shift from fonts (font-display: swap)
[ ] Lighthouse score target: Performance ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95

Browser Testing
[ ] Chrome (latest)
[ ] Firefox (latest)
[ ] Safari (latest / iOS)
[ ] Mobile Chrome (Android)
```

---

*Last updated: Phase 1 — Analysis & Architecture*  
*Next step: Phase 2 — Project Initialization*
