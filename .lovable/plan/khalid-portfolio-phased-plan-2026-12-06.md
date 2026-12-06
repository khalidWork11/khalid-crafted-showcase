# Khalid Portfolio — Phased Plan

## Environment check (done by me)
Your environment is already set up, so you don't need to run `node -v`, `npm -v` or `git --version`. The project is a fresh, empty template with TypeScript, Tailwind v4, file-based routing with server rendering, and Git. I build and check every phase in the live preview.

Stack note: the project uses TanStack Start, not the Next.js App Router. It covers the same ground: file-based routes, server rendering, per-page SEO tags and code splitting. Three.js, React Three Fiber, Drei, Motion and Lucide all work on it as they are. Deployment is via Lovable Publish, or you can export to GitHub and host on Vercel or another Node host.

## Phases (each waits for your "works" before the next)
1. Requirements validation: lock the content list below and mark pending items.
2. Architecture: one-page site at `/`, with section components and typed content data.
3. Initialization: install `three @react-three/fiber @react-three/drei motion lucide-react`.
4. Design system: tokens in styles.css (deep black, navy, purple and cyan glow), fonts, glass card, glow button and section heading primitives.
5. 3D hero and background: a lazy-loaded canvas with particles, glowing spheres and abstract shapes. It also has an abstract 3D "core" avatar with idle float and mouse tilt. Name, title, intro, CTAs and socials. A static gradient fallback is used on low-power devices, with reduced motion and before the canvas loads.
6. Sections: About, Skills, Projects (ParkEase plus pending cards), Experience, Education, AI Tools & Workflow, Achievements, Contact (mailto plus socials).
7. Interactions: scroll reveals with staggered timing, a skill marquee that pauses on hover and with reduced motion, card tilt, magnetic buttons, a navbar that changes on scroll with an active-section indicator, a mobile menu, and a cursor effect only on fine pointers.
8. QA: keyboard and focus checks, contrast, semantic landmarks, SEO head tags, render pausing when the tab is hidden, and a browser test at desktop and mobile sizes.
9. Deployment: publish, plus optional steps for a GitHub export to Vercel.

## Verified content used
Identity, contacts, education (BUBT, UoPeople, HSC, SSC), ParkEase (role limited to project management and team coordination), 16 skills grouped as Frontend, Backend, Languages and Databases (no ratings), 10 AI tools listed as "tools I use", the Aspire Leadership Programme 2025, and languages.
Pending: other projects, screenshots, ParkEase repo and demo links. These show as clearly labelled "Coming soon" cards until you verify them.

## Technical details
- Folders: `src/components/three/*` (Canvas, scene, avatar), `src/components/sections/*`, `src/components/ui/*`, `src/content/profile.ts` (typed, `null` = pending).
- The 3D code loads in the browser only (lazy import plus a client-only guard), with dpr capped at 1.5 and about 600 instanced particles. Rendering uses `frameloop="demand"` when idle and pauses when off-screen.
- Motion `whileInView` with `useReducedMotion`. CSS marquee using `animation-play-state`.
- Risks: GPU cost on phones (mitigated by the fallback), SSR errors from window access (mitigated by the client-only guard), and layout shift (mitigated by fixed hero height).
