# Nayak Labs — Interaction & Product Audit

> **Date:** 2026-12-30  
> **Direction:** Keep the exact Dark (`#090710` / `#8B5CF6` / `#4F46E5` / `#F5F3FB`) and Light (`#FCFBFF` / `#6D28D9` / `#3730A3` / `#120F1D`) color theme. Make surfaces calm, minimal, easy on the eyes, and genuinely high-craft. Retire **DI Notes** and **EventMesh 3D** and feature **Palate** as the single signature product.

---

## 1. Pass 1 Changes Already Applied

| File | Change |
| :--- | :--- |
| `src/index.css` | Preserved all dark/light color tokens. Flattened `.glass-panel`, `.frosted-slab`, `.card-tactile`, `.btn-primary`, `.btn-ghost`, `.btn-tactile`, `.glass-pill`, and `.navbar-glass` — removed diagonal gloss sheen sweeps, fluted vertical stripes, 3D extruded keycap borders, and neon glow halos. Replaced with crisp 1px borders and fast `150–180ms` hover states. |
| `src/App.tsx` | Removed `TargetCursor` (custom snapping cursor) and both `CurvedLoop` marquee ribbons. Visitors now land directly on the hero without waiting on the auto-playing `IntroSequence`. |
| `src/components/ui/BorderBeam.tsx` | Disabled the rotating border beam animation across all cards/sections (clean no-op until imports are removed in Pass 2). |
| `src/components/Navbar.tsx` | Removed glowing shadow on brand dot, flattened the `Connect` button to a clean solid accent fill, and removed `00`–`05` numbering prefixes in the mobile drawer. |

---

## 2. Full Interaction Inventory: Keep vs. Simplify vs. Remove

### A. Global Shell & Chrome

| Interaction | Current Location | Decision | Why / Next Action |
| :--- | :--- | :--- | :--- |
| **Dark / Light Theme Toggle** | `src/components/Navbar.tsx`, `src/utils/themeContext.tsx` | **KEEP** | Core utility; easy on the eyes in both modes. |
| **Sliding Active Nav Pill** | `src/components/Navbar.tsx` | **KEEP** | Subtle, crisp, functional orientation cue. |
| **Mobile Navigation Drawer** | `src/components/Navbar.tsx` | **KEEP** | Essential for mobile navigation (numbers already removed). |
| **Navbar `Connect` CTA** | `src/components/Navbar.tsx` | **KEEP** | Flattened to solid accent; routes/scrolls directly to `#contact`. |
| **Lenis Smooth Scroll** | `src/App.tsx` | **SIMPLIFY / EVALUATE** | Keep only if wheel scrolling feels natural and snappy; consider native CSS smooth scroll if it ever feels heavy. |
| **ScrollReveal Entrance Animations** | `src/components/ScrollReveal.tsx` | **SIMPLIFY** | Switch heavy `blur-focus` transitions to subtle fade + short translate (`≤12px`, `200–350ms`). |
| **Custom `TargetCursor`** | `src/components/ui/react-bits/TargetCursor.tsx` | **REMOVE** *(done in App.tsx)* | Classic "trying to be cool" gimmick; hurts pointer precision and feels noisy. Delete file in cleanup. |
| **`CurvedLoop` Marquee Ribbons (2×)** | `src/components/ui/react-bits/CurvedLoop.tsx` | **REMOVE** *(done in App.tsx)* | Constant horizontal motion creates eye strain and feels templated. Delete file in cleanup. |
| **`BorderBeam` Rotating Glows** | `src/components/ui/BorderBeam.tsx` | **REMOVE** *(disabled)* | Draws attention to empty container edges instead of real content. Remove remaining imports from `About.tsx`, `WhyChooseUs.tsx`, and `Hero3D.tsx`. |
| **Desktop `IntroSequence` Gate** | `src/components/intro/IntroSequence.tsx` | **REMOVE** *(bypassed)* | Delays first contentful impression on landing. Keep hero immediate; optionally remove replay button from `Navbar.tsx` and `Footer.tsx`. |
| **`SectionRailTracker`** | `src/components/ui/SectionRailTracker.tsx` | **SIMPLIFY OR REMOVE** | Evaluate on desktop — the sticky top navbar already tracks active sections. Removing reduces side-edge clutter. |
| **`GlobalCanvasBackground` / `GrainOverlay`** | `src/components/ui/GlobalCanvasBackground.tsx`, `src/components/GrainOverlay.tsx` | **SIMPLIFY** | Keep background calm and ultra-low opacity; disable heavy animated canvas loops for lower CPU/eye fatigue. |
| **Generative `ambientAudio` Drone & UI Ticks** | `src/utils/audioEngine.ts` | **REMOVE** | Unsolicited sound ticks on hover/scroll/sort feel gimmicky on a studio site. Remove hooks from `App.tsx`, `Hero3D.tsx`, `PillarStack.tsx`, `SocialMediaSection.tsx`, `SectionRailTracker.tsx`, and `IntroSequence.tsx`. |

### B. Homepage Sections

| Interaction | Current Location | Decision | Why / Next Action |
| :--- | :--- | :--- | :--- |
| **Hero 3D Workbench / Letter Bounce** | `src/components/Hero3D.tsx` | **SIMPLIFY** | Calm down 3D tilt cards and bouncing letter audio; frame **Palate** cleanly as the flagship visual/link right from the hero. |
| **PillarStack (P, S, A Divisions)** | `src/components/pillars/PillarStack.tsx` | **SIMPLIFY** | Keep the three-pillar structure (Products, Services, Training). Update **Products** pillar to feature **Palate** (remove embedded sorting sound/demo). |
| **About / Core Stack Banner** | `src/components/About.tsx` | **KEEP & TIGHTEN** | Good, honest copy. Remove `BorderBeam` import; keep the 3 ethos items and clean stack pills without excessive box nesting. |
| **WhyChooseUs 5-Step Switchboard** | `src/components/WhyChooseUs.tsx` | **KEEP & TIGHTEN** | Genuine, helpful delivery process. Remove `BorderBeam` import and glowing progress bar shadow; keep tab switching snappy. |
| **SocialMediaSection Carousel** | `src/components/SocialMediaSection.tsx` | **SIMPLIFY** | Remove auto-scroll audio tick; prefer clean manual carousel or calm grid so users read at their own pace. |
| **Contact Channels & Copy Email** | `src/components/Contact.tsx` | **KEEP & UPGRADE** | Clipboard copy with check icon is genuinely useful. Upgrade `nayaklabs.ai@gmail.com` to a custom-domain address (e.g., `hello@nayaklabs.com`) when ready. |
| **Footer** | `src/components/Footer.tsx` | **KEEP & ENHANCE** | Add subtle live Bengaluru time (`IST`) and remove `Replay Intro` link if intro is fully retired. |

### C. Subpages & Product Modules

| Interaction | Current Location | Decision | Why / Next Action |
| :--- | :--- | :--- | :--- |
| **DI Notes Sorting Visualizer** | `src/components/products/DiNotesVisualizer.tsx` | **RETIRE** | Retiring for now to keep product focus sharp. |
| **EventMesh 3D Globe Radar** | `src/components/products/EventMeshRadar.tsx` | **RETIRE** | Retiring for now to keep product focus sharp. |
| **ProductsPage Switcher (DI Notes / EventMesh)** | `src/pages/ProductsPage.tsx` | **REPLACE WITH PALATE** | Redesign `/products` as the dedicated **Palate** flagship showcase page (copy, screenshots, 3-step flow, Ask Palate examples, live preview link). |
| **ServicesPage Architecture Preview** | `src/components/services/ServiceArchitecturePreview.tsx` | **KEEP** | Interactive and directly relevant to engineering services buyers. |
| **ServicesPage Scope Estimator** | `src/components/services/ProjectScopeEstimator.tsx` | **KEEP** | Practical utility that converts visitors into concrete inquiries. |
| **AcademicsPage Curriculum Terminal** | `src/components/academics/CurriculumTerminal.tsx` | **KEEP** | Useful interactive syllabus browser for the Training division. |

---

## 3. Signature Product Replacement: **Palate**

Source: Attached **Palate by NayakLabs — Showcase Document** (4 pages).

- **Live Preview URL:** `https://palate-staging.nayaklabs-ai.workers.dev`
- **Category:** AI-Powered QR Restaurant Menus & Ordering Workspace
- **Primary Tagline:** *Talk to the menu. Order in your own words.*
- **Secondary Headline:** *One QR menu for guests. One workspace for the restaurant.*
- **Footer Tagline:** *Scan. Ask. Order.*

### Copy-Ready Blurbs (from Showcase Doc)

**Short Version:**
> Palate by NayakLabs is an AI-powered QR menu and ordering platform for restaurants. Guests scan, talk to the menu in their own words, and order; restaurants manage menu, kitchen, billing and analytics from one workspace.

**Longer Version:**
> Palate turns a printed menu into a conversation. A restaurant uploads its existing menu - photo, PDF, CSV or Excel - and gets a mobile QR menu with search, dietary and budget filters, and table-wise QR codes. Guests do not just scroll: they ask. "Something spicy and veg under 300" returns real dishes from the live menu, ready to add and order to the table. Behind the scenes, orders reach the kitchen display, KOTs and receipts print cleanly, payments are recorded at the counter, and owners see which dishes, tables and guest questions drive the business.

### Key Capabilities

**For Guests**
- Scan the table QR — no app download; menu opens directly on the phone.
- Search dishes or filter by veg, Jain, vegan, budget per dish, spice level, and allergens.
- Ask Palate in plain language (text or voice) and add recommended dishes in one tap.
- Order to the table and see the receipt when the bill is closed.

**For Restaurants**
- Upload an existing menu as a photo, PDF, CSV, or Excel file to go digital.
- Manage dishes, tables, and printable QR codes from a single dashboard.
- Send live orders to the kitchen display, print price-free KOTs and guest receipts.
- Record cash, UPI, and card payments, split bills, and read dish/revenue/guest-question analytics.

### 3-Step Flow
1. **Upload the menu** — Import the current menu instead of retyping every dish.
2. **Put QR on tables** — Each table gets its own printable QR code.
3. **Guests order, kitchen cooks** — Orders flow to the kitchen display; billing closes the loop at the counter.

### Sample *Ask Palate* Prompts (for Interactive Preview / Showcase Cards)
- `"Something spicy and veg under 300"`
- `"Add paneer tikka and suggest a main to share"`
- `"Make it less spicy - and something for four people"`

### Assets to Export from PDF for `/products`
- Hero illustration (table with QR card, naan, curry, phone UI)
- Mobile screen 1: **Guest Menu** (`nayak foods` — search, categories, prices, Ask Palate bar)
- Mobile screen 2: **Filters** (dietary, budget per dish, spice level, avoid allergens)
- Mobile screen 3: **Ask Palate AI Chat** (live menu recommendations with `Add +` buttons)

> **Check before publishing:** The showcase PDF lists Instagram as `@nayaklabs.si`, while the current website (`src/components/Contact.tsx`) links to `nayaklabs.ai`. Confirm which handle is canonical before wiring links.

---

## 4. Retirement Checklist (DI Notes & EventMesh 3D)

References currently found in `src/` to clean up when building the Palate showcase:

- `src/components/products/DiNotesVisualizer.tsx` — remove or move to an archive branch.
- `src/components/products/EventMeshRadar.tsx` — remove or move to an archive branch.
- `src/pages/ProductsPage.tsx` — replace `PRODUCTS` array, mobile switcher, and visualizer embeds with **Palate** showcase.
- `src/data/divisions.ts` — update `#AlgorithmVisualizer`, `#EventMesh`, and product copy/tags/metrics to reflect **Palate**.
- `src/components/pillars/PillarStack.tsx` — update Products card content and remove sorting sound demo.

---

## 5. Suggested Next Steps

1. **Confirm the Instagram handle** (`@nayaklabs.ai` vs `@nayaklabs.si`) and confirm whether you want **DI Notes / EventMesh** deleted or kept on a separate git branch.
2. **Export the 4 visual images** from the Palate PDF into `public/palate/` (hero illustration + 3 phone mockups).
3. **Pass 2:** Rebuild `src/pages/ProductsPage.tsx` + update `src/data/divisions.ts` and `src/components/pillars/PillarStack.tsx` to showcase **Palate** as the single signature product in the calm dark/light theme.
4. **Pass 3:** Remove dead unused imports/files (`TargetCursor`, `CurvedLoop`, `BorderBeam`, `IntroSequence`, `ambientAudio` ticks) and verify clean build + mobile/desktop readability.
