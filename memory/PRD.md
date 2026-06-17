# Wildora — Luxury Nature & Wildlife Experiences (Landing Page)

## Original problem statement
Build a premium, fully responsive, single-page website for a luxury nature and wildlife experience company (similar to Avian Experiences, but more modern, minimal, and elevated). React + Tailwind. Strictly frontend. Sections: Navbar, Hero, Featured Experiences (3 cards), Why Choose Us (3 columns with Lucide icons), Footer. Palette: crisp white + sand/beige/mocha. Modern sans-serif. Lots of white space.

## Architecture
- React 19 + react-router-dom (single route `/`)
- Tailwind CSS (CRA + craco)
- Google Fonts: Outfit (display) + Manrope (body) loaded in `public/index.html`
- Design tokens as CSS variables in `src/index.css` (`--wild-bg`, `--wild-primary`, etc.)
- IntersectionObserver-based reveal hook (`src/hooks/useReveal.js`)
- Modular landing components under `src/components/landing/`
- Editable content in `src/data/experiences.js`

## What's implemented (2026-12)
- Sticky transparent → glass navbar with mobile sheet
- Immersive hero with overlay, eyebrow, headline, subhead, primary + secondary CTA
- Featured Experiences: 3 editorial cards (4:5 image, hover scale, location, title, description, Explore link)
- Why Choose Us: 3 pillars with Lucide icons (Compass, Sparkles, Leaf) in sand circles
- Footer: large mailto CTA, atelier/visit columns, copyright, 3 social icons
- Scroll-reveal animation on section content
- Fully responsive at mobile + desktop
- `data-testid` attributes on all interactive elements
- Verified with `testing_agent_v3` (iteration_1.json: 8/8 PASS)

## User personas
- Affluent travellers seeking private, conservation-conscious wilderness journeys

## Core requirements (static)
- Frontend-only, no backend logic
- Crisp white + light-brown palette
- Modern sans-serif, generous white space
- Single-page vertical scroll

## Backlog
### P1
- Replace experience card images with first-party photography
- Wire up a contact form (Formspree, Resend, or backend) when desired
- Add a /experiences detail page per journey

### P2
- Add a press/testimonials strip
- Add multi-language toggle (EN/FR)
- CMS-driven experience entries

## Next tasks
- Hook real CMS or simple JSON-backed admin for experiences
- Capture leads via Resend or backend `POST /api/leads`
- Light SEO pass (OG image, structured data)
