# shiva-reddy-portfolio

A production-grade personal portfolio website for **Shiva Reddy** — DevOps & Cloud Engineer.

Built with Next.js 14 (App Router), Tailwind CSS, and TypeScript. Dark terminal-inspired aesthetic with subtle animations, scroll-triggered reveals, and animated skill bars.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Fonts**: JetBrains Mono, Space Mono, DM Sans (Google Fonts)

## Sections

- **Hero** — Typewriter role animation, key metrics, CTAs
- **About** — Bio, terminal JSON card, certifications
- **Projects** — 3 featured projects with impact metrics
- **Experience** — Timeline with achievement-driven highlights
- **Skills** — Animated proficiency bars by category
- **Contact** — Email copy, LinkedIn, phone

## Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/shiva-reddy-portfolio.git
cd shiva-reddy-portfolio

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build

```bash
npm run build
npm start
```

No environment variables are required. The project runs entirely client-side without external APIs.

## Project Structure

```
shiva-reddy-portfolio/
├── app/
│   ├── globals.css      # Global styles, animations, utility classes
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page composition
├── components/
│   ├── Navbar.tsx       # Sticky nav with active section tracking
│   ├── Hero.tsx         # Hero with typewriter effect
│   ├── About.tsx        # Bio + terminal card + certifications
│   ├── Projects.tsx     # Featured project cards with impact metrics
│   ├── Experience.tsx   # Timeline-style work history
│   ├── Skills.tsx       # Animated skill bar groups
│   ├── Contact.tsx      # Contact methods with copy-to-clipboard
│   └── Footer.tsx       # Minimal footer
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── package.json
```
