# Design PRD — Centre for Oceanic AI (COAI) Web Page

> Source of truth for this project. Content source: `COAI_Website_Content_v2.docx` (Dec 2026).

## 1. Goal
A single, compact page for the Centre for Oceanic AI that sits **inside the CVV university website** (cvv.ac.in), matching its look while adding a light ocean identity.

## 2. Tech
- **Vite + React** (single page, no page reloads).
- Pill tabs swap content panels; active tab is reflected in the URL hash (`#research`, `#gallery`…) so panels are linkable.
- Static build output, embeddable/hostable under the university site.
- Images are served from `public/images/` (see §7).

## 3. Design Theme (mildly follows cvv.ac.in)
| Token | Value | Use |
|---|---|---|
| Navy (primary) | `#24245A` | Header strip, footer, accent headings |
| Gold (accent) | `#CCA668` | Active pill, primary buttons |
| Teal (ocean accent) | `#0A847C` | Highlights, icons, links |
| Heading text | `#262626` | h1 ~40px / 600 |
| Body text | `#636363` | 14–16px |
| Tint background | `#E7F6FF` | Alternate section backgrounds |
| Surface | `#FFFFFF` | Page background |
| Fonts | Outfit (headings, numbers) · Plus Jakarta Sans (body), self-hosted via Fontsource | Everywhere |

**Style rules**
- White, airy, flat; minimal shadows; generous whitespace.
- Pills: fully rounded, white with light border; active = gold fill.
- Cards: light border or tint background, small radius.
- Hero: full-bleed, centred text on deep blue with soft CSS light rays and drifting particles: eyebrow, title, gold rule, tagline. No logo, no video.
- Icons: Lucide line icons via `react-icons/lu` — no emoji.
- About: centred layout; stats as navy numbers with gold underline on white (no background); Vision as one large centred quote (no box); Mission as a 4-column row with teal top rules (2 cols tablet, 1 col phone).
- Mobile: pills scroll horizontally; cards stack to one column.

## 4. Page Layout
1. **Hero** — "Intelligence from the Deep" + tagline: *Artificial intelligence, robotics and ocean science for healthy seas and resilient coasts.*
2. **Pill bar** (sticky on scroll).
3. **Active panel** content.
4. **Footer** — contact block + closing line.

## 5. Pills & Content (compacted from 13 pages → 7 pills)

### 5.1 About (default)
- Short intro (2–3 lines).
- **At a glance** stats: 1 patent · 4 AI platforms · 3 in-house vehicles · 6+ projects · 2+ funded · 35+ events.
- Vision & Mission (condensed bullets).
- Timeline (horizontal, mobile vertical): 2023–24 Arctic → 2024 IBIC MoU + patent filed → 2025 Lab founded (1 Sep) → 2026 SAUVC 2026, awards → 2027 NIOT SAVe 2.0 shortlist.
- Message from the Head (short pull-quote) — Dr. Anupama Jims.
- News (last section, newest first): featured latest story in a navy card + remaining items as a dated list.

### 5.2 Research & Projects (merged pill; order: vehicles → competitions → themes → platforms → projects)
- 6 themes as compact cards: Coral reefs · Algal blooms & ocean colour · Plankton/fisheries/aquaculture · Polar & climate · Marine robotics · Coastal digital twins.
- 6 platforms as cards with "read more": **CoralSense AI**, **BloomMind AI**, **Ocean Twin AI**, **OceanGPT**, **MariculturAI**, **AI Zooplankton Monitor**.

_(5.3 content now lives inside the Research & Projects pill, shown first.)_

### 5.3 Vehicles, Competitions & Projects
- Projects table (7): Arctic ocean-atmosphere & zooplankton (NCPOR) · Lakshadweep mesophotic reef fish (ZSI) · AI Zooplankton Monitor · AI fish catch forecasting · Arctic climate & marine life (JAIN, NCPOR) · Four AI platforms (student) · Dhruva & Pragna AUVs (NIOT).
- Vehicle cards with studio render (cover.webp) + key specs (no team names):
  - **Dhruva** — hybrid AUV/ROV, vectored thrust, 8 thrusters, 6-DoF, rated 300 m, YOLOv8 on OAK-D Lite, RPi 5 + Pixhawk/ArduSub.
  - **Pragna** — low-cost hybrid AUV/ROV, elliptical twin-deck, 8 self-assembled thrusters, rated 100 m, YOLOv5 on RPi 5 + Pixhawk.
  - **Agastya** — autonomous surface vehicle, water-quality probes + radar, relay to AUVs.
- Shared feature: in-house tendon-driven 3-finger gripper.
- Competitions: NIOT SAVe 2.0 2027 (top 35 nationally), SAUVC 2026 edition selection. Mentor: Dr. Anupama Jims.

### 5.4 Publications & Awards
- Order: patent first (prominent hero card) → research papers → milestones (illustrated path).
- Patent: Indian Patent No. 574041 — AI-enabled zooplankton counting & classifying device.
- 3 papers with DOI links: Int. J. Climatology 46(16) 2026 (10.1002/joc.70643); Czech Polar Reports 16(1) 2026 (10.5817/CPR2026-1-3); Czech Polar Reports 13(2) 2024 (10.5817/CPR2023-2-15).
- Awards list: OCEANAI 2026 Best Oral Presentation · NIOT SAVe 2.0 shortlist · SAUVC 2026 · GENESIS EIR-3 expert evaluation · ESTIC 2026 · IEEE OES chapter / ANRF collaborator.

### 5.5 People
- **Dr. Anupama Jims** — Head of Centre; Asst. Professor, CVV IST; Indian Arctic Expedition member; PI of Arctic project; inventor of zooplankton device.
- **Dr. M. Syed Marjuk** — Senior Research Fellow; marine biologist (remote sensing, plankton, AI); PhD Bharathidasan University (ISRO-SAC funded).
- Photo + 3–4 line bio each.
- Head & fellow cards: editorial split — tall portrait left, gold rule, name in large Outfit, Resume (PDF in `public/resumes/`) + LinkedIn buttons. Every person incl. students may have a LinkedIn link.
- Order: Head (featured, large photo) → Research fellows → Student teams (stacked, full width): **Chinmaya AUV** (12 members, lead Krishna K), then **Chinmaya ASV** (member names/roles/photos to be added by owner).

### 5.6 Collaborations & Outreach
- Partner grid (9): NCPOR · ZSI · NPOL · NIO · NIOT · ANRF · IEEE OES · JAIN University · Shree Govindram Seksaria Charity Trust.
- Courses: AI in Marine Ecosystems, Marine Data Analytics, Ocean Robotics (B.Tech).
- Workshops, internships, capstones; IEEE OES Student Branch Chapter; 35+ events.

### 5.7 Gallery
- Responsive masonry/grid of photos, filterable by category chips: **All · Vehicles · Field Work · Events · Awards · Lab · Platforms**.
- Click → lightbox with caption, prev/next, keyboard + swipe support.
- Photos come from `public/images/gallery/<category>/`; captions from a single manifest (`src/data/gallery.js`).
- Empty categories are hidden automatically.

### 5.8 Join Us
- News moved to the end of About (5 items: NIOT shortlist · ESTIC 2026 · OCEANAI award · PhD defence · Arctic papers).
- Join Us — 4 cards: Students · Researchers · Industry & Government · Startups.
- Contact block (address + links).

## 6. Footer
- Centre for Oceanic AI, AI Research and Innovation Centre, IBIC, Chinmaya Vishwa Vidyapeeth, LP Campus, Onakkoor, Piravom, Ernakulam, Kerala 682319.
- Links: cvv.ac.in/research/ai-research-and-innovation-centre/ · www.cvv.ac.in
- Closing line from content doc.

## 6a. Animations — Balanced level
Library: **Framer Motion** + plain CSS. Calm, oceanic, never flashy.

| Area | Animation |
|---|---|
| Hero | Rays sway; particles drift; text fades + rises |
| Pills | Gold active highlight slides between pills (shared layout) |
| Panel switch | Fade out → fade in + ~12px rise, ~250ms |
| Stats | Count up from 0 when scrolled into view |
| Cards | Staggered fade-up on reveal; hover = slight lift + soft shadow |
| Timeline | Line draws on scroll; year dots pop in |
| Vehicle cards | Image slight zoom on hover; specs slide up as overlay |
| Gallery | Animated reflow on filter change; lightbox zooms from thumbnail |
| Partners | Slow infinite logo marquee (pauses on hover) |

**Guardrails**
- Respect `prefers-reduced-motion` — disable motion, keep content visible.
- Reveal animations play once (not on every scroll).
- Animate only `transform` / `opacity`.
- Excluded (Rich level): floating particles, parallax, 3D tilt.

## 7. Image Assets
All images live in `public/images/` — drop files in the matching folder:

```
public/images/
├── hero/                 # hero/banner background (wide, ≥1920px)
├── vehicles/
│   ├── dhruva/           # Dhruva photos (cover.jpg = card image)
│   ├── pragna/           # Pragna photos (cover.jpg = card image)
│   └── agastya/          # Agastya photos (cover.jpg = card image)
├── platforms/            # flyers: coralsense, bloommind, oceantwin, oceangpt…
├── people/               # anupama-jims.jpg, syed-marjuk.jpg (square)
├── partners/             # partner logos (png/svg, transparent)
└── gallery/
    ├── vehicles/
    ├── fieldwork/
    ├── events/
    ├── awards/
    └── lab/
```
- Formats: `.jpg`/`.webp` for photos, `.png`/`.svg` for logos.
- Naming: lowercase, hyphens, no spaces (e.g. `dhruva-pool-trial-01.jpg`).
- Missing images fall back to a neutral placeholder.

## 8. Out of Scope (for now)
- Multiple routed pages / CMS.
- Contact form (no email provided yet).
- Highlights ticker (duplicates News).

## 9. Open Items
- Centre email / phone for Contact & Join Us — **to be added later by owner**.
- Logo usage (CVV / COAI).

## 10. Decisions
- **Deployment:** inside cvv.ac.in (embedded within the university site). Styles must be scoped so they don't clash with the host page.
