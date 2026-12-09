<div align="center">
  <img src="https://raw.githubusercontent.com/MohdArshad-cell/CareerCatalyst2.0/master/public/hero-mockup.webp" alt="Career Catalyst" width="800" />

  <br />
  <br />

  <h1>Career Catalyst</h1>

  <p>
    <strong>Done-For-You US Job Applications, Role-Specific ATS Resumes &amp; LinkedIn SEO.</strong><br />
    Built for US university grads, OPT/STEM-OPT candidates, and early-career professionals across Electrical, Construction, Mechanical, CS/IT, and Business &amp; Data tracks.
  </p>

  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  </p>
</div>

<hr />

## Table of Contents
- [About the Project](#about-the-project)
- [Core Services & Sprint Packages](#core-services--sprint-packages)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Environment Variables](#environment-variables)
- [Installation & Setup](#installation--setup)
- [Project Structure](#project-structure)
- [Performance & Accessibility](#performance--accessibility)

---

## About the Project

**Career Catalyst** helps US job seekers reclaim 15–20 hours every week by taking over the repetitive job-application grind across Workday, Greenhouse, Lever, iCIMS, and LinkedIn—paired with role-specific ATS resumes (`PDF + editable .docx`) and LinkedIn Recruiter SEO.

Instead of spam bots or generic one-size-fits-all templates, every application is human-reviewed, tailored to the job description, and logged daily in a shared Google Sheet tracker.

---

## Core Services & Sprint Packages

### 3-Step System + Optional Add-On
1. **Done-For-You Tailored Job Applying (`/services/job-applying`):** Human-submitted applications across Workday, Greenhouse, Lever, iCIMS, and LinkedIn with JD-aligned resume keywords and 24/7 Google Sheet tracking.
2. **Role-Specific ATS Resumes (`/services/resume`):** 1–3 distinct Master Resumes (e.g., Electrical, Construction, Mechanical, CS/IT, Business/Data) delivered in **ATS-tested Single-Column PDF + Editable Word (`.docx`)**.
3. **LinkedIn Recruiter SEO (`/services/linkedin`):** Keyword-indexed headlines, About & Skills optimization, `Open-to-Work (Recruiters only)`, and 100% date/title parity with your resume.
4. **Optional Add-On (`+$99`) (`/services/portfolio`):** Deployed Next.js developer portfolio (Tech) or Business & Analytics Case-Study showcase (Non-Tech).

### Transparent US Sprint Tiers (`/pricing`)
| Package | Price | Resumes (`PDF + .docx`) | Tailored Apps | Tracking & Support |
| :--- | :--- | :--- | :--- | :--- |
| **Starter Sprint** | **$149** (one-time) | 1 Master Resume | 50 Apps | Live Google Sheet Tracker (~1 week) |
| **Job-Search Accelerator** *(Most Popular)* | **$349** (50/50 split) | 2 Role-Specific Resumes | 200 Apps | Live Tracker + Weekly Email Summary (~3–4 weeks) |
| **Intensive Full-Sprint** | **$549** (50/50 split) | 3 Role-Specific Resumes | 400 Apps | Priority Daily Tracker + Bi-weekly 15-min Call (~5–6 weeks) |

- **À La Carte Add-Ons:** Custom Web / Case-Study Portfolio (`+$99`), Extra 100 Tailored Applications (`+$129`), Additional Role-Specific Resume (`+$39`).
- **Accepted Payment Methods:** PayPal & Wise (with 50% upfront / 50% mid-way split on `$349` and `$549` sprints).

---

## Key Features

- **Unified Hero Sprint Card & Live Tracker Preview:** Clean sprint dashboard showing ATS score alignment and real-time tracker rows across Electrical, Construction, Mechanical, CS/IT, and Business roles.
- **Interactive Before/After Tools:** Role-based bullet switcher (`Proof`), drag-to-compare resume slider (`ResumeSlider`), ATS parse simulation (`ATSScanner`), and bullet rewrite preview (`MiniATSLeadMagnet`).
- **AI Q&A Assistant (`FloatingChat`):** Lazy-loaded Gemini 1.5 Flash streaming chat widget (`/api/chat`) with Zod payload validation, IP rate limiting, and `localStorage` persistence.
- **Contextual WhatsApp Routing:** Centralized CTA helpers in `src/config/site.ts` opening WhatsApp with package- and service-specific pre-filled prompts.
- **MDX Blog Engine:** Practical guides on Workday/Greenhouse ATS and LinkedIn Recruiter SEO rendered with `next-mdx-remote` and `gray-matter`.
- **Fully Responsive Across All Devices:** Adaptive mobile-first layouts (`320px+`), card-based mobile tracker views (zero horizontal table overflow), and touch-safe interactions.

---

## Tech Stack

- **Framework:** [Next.js 16.3.3](https://nextjs.org/) (App Router & Turbopack)
- **UI Library:** [React 19.2.8](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/)
- **Styling & Animation:** [Tailwind CSS v4](https://tailwindcss.com/), `@tailwindcss/typography`, [Framer Motion 13](https://www.framer.com/motion/), [Lucide React](https://lucide.dev/)
- **AI & Content:** [Vercel AI SDK](https://sdk.vercel.ai/) (`ai` + `@ai-sdk/google`), [Zod](https://zod.dev/), `next-mdx-remote`, `gray-matter`, `react-markdown`

---

## Environment Variables

Create a `.env.local` file in `us-tech-interviews/`:

```env
GEMINI_API_KEY=your_google_gemini_api_key
NEXT_PUBLIC_WHATSAPP_NUMBER=917887096421
NEXT_PUBLIC_CONTACT_EMAIL=hello@careercatalyst.com
```

---

## Installation & Setup

### Prerequisites
- Node.js `v18+`

### 1. Clone the repository
```sh
git clone https://github.com/MohdArshad-cell/CareerCatalyst2.0.git
cd CareerCatalyst2.0
```

### 2. Install dependencies
```sh
npm install
```

### 3. Run the development server
```sh
npm run dev
```

Open `http://localhost:3000` in your browser.

### 4. Lint & Type-Check
```sh
npm run lint
npx tsc --noEmit
npm run build
```

---

## Project Structure

```text
├── public/
│   ├── bad_resume.webp
│   ├── good_resume.webp
│   ├── hero-mockup.webp
│   └── resumes/                  # Single-column resume template previews
├── src/
│   ├── app/
│   │   ├── about/                # About page & sprint highlights
│   │   ├── api/chat/             # Streaming Gemini chat route with Zod + rate limit
│   │   ├── blog/                 # MDX blog index & [slug] dynamic routes
│   │   ├── faq/                  # Searchable & filterable US-student FAQ
│   │   ├── pricing/              # Sprint tiers, add-ons, split payment & scope clarity
│   │   ├── services/
│   │   │   ├── job-applying/     # Done-For-You Job Applying workflow & tracker
│   │   │   ├── linkedin/         # LinkedIn Recruiter SEO & resume parity
│   │   │   ├── portfolio/        # Optional Tech & Non-Tech Case-Study showcase
│   │   │   ├── resume/           # Multi-role ATS Resumes (PDF + .docx)
│   │   │   └── page.tsx          # 3-Step System + Optional Add-On overview
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx              # Homepage
│   ├── components/
│   │   ├── ATSScanner.tsx
│   │   ├── FAQ.tsx
│   │   ├── FloatingChat.tsx
│   │   ├── FloatingChatPanel.tsx # Lazy-loaded chat panel
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── MiniATSLeadMagnet.tsx
│   │   ├── Navbar.tsx
│   │   ├── Pricing.tsx
│   │   ├── Process.tsx
│   │   ├── Proof.tsx
│   │   ├── ResumeSlider.tsx
│   │   ├── Services.tsx
│   │   ├── TiltCard.tsx
│   │   └── TrackerPreview.tsx    # Responsive desktop table + mobile card tracker
│   ├── config/
│   │   └── site.ts               # Centralized WhatsApp, email & payment config
│   ├── content/blog/             # MDX articles
│   ├── data/constants.ts
│   └── lib/blog.ts
├── next.config.ts                # optimizePackageImports for framer-motion & lucide-react
└── package.json
```

---

## Performance & Accessibility

- **Optimized First-Load Bundles:** `optimizePackageImports` enabled for `framer-motion` and `lucide-react`, with `FloatingChatPanel` lazy-loaded only when opened.
- **Compressed WebP Assets:** Hero and before/after resume images compressed to `< 150 KB` `.webp`.
- **Font Optimization:** `next/font/google` preloads `Inter` and `JetBrains Mono` cleanly.
- **Reduced Motion & Touch Safety:** `useReducedMotion` respected across animations, and 3D card tilt disabled on touch/coarse-pointer devices.
