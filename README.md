# KrishiMitra (কৃষিমিত্র) — Aethermind 2026 (Round 1 Static Frontend Mockup)

> **Round 1 Compliance Notice (Section 3.2 & Section 5.3):**
> This repository contains **only the static frontend UI mockup and documentation** for the Round 1 Preliminary Submission (due December 5, 2026). All backend logic, database schemas, external API integrations, and AI/ML model implementations are intentionally omitted until the Round 3 build phase begins on December 11, 2026 at 12:00 PM.

## Project Overview

**KrishiMitra (কৃষিমিত্র)** is an integrated Bangla-first agricultural and aquaculture platform connecting three interdependent roles across rural Bangladesh:

1. **Smallholder Farmer (`সাধারণ কৃষক`)** — Crop leaf triage with audio readout (`Listen / শুনুন`), visual-clue soil & NPK calculator with 1-tap verified shop SMS pickup reservation, zero-hardware pond risk monitor (colorimetric test strips + weather forecast), direct marketplace, and KrishiBot Q&A.
2. **Commercial Agri-Entrepreneur (`বাণিজ্যিক কৃষি উদ্যোক্তা`)** — Commercial multi-pond hatchery IoT fleet (Pro Tier), wholesale produce procurement bids on farmer lots, and contract harvest supply management. *(Local DAE agro-shops remain farmer-facing verified pickup/rate directories without extra portal bloat.)*
3. **Local Agricultural Officer (`কৃষি কর্মকর্তা — UAO/SAAO`)** — Union-wise outbreak & pond risk heatmap, searchable directory of all and individual farmers with case inspection/approval, and live mass advisory broadcasting.

- **Competition Track:** Category 1 — Agriculture (Agro / Agritech)
- **UN SDG Alignment:** Target 2.3 & Target 2.4
- **License:** MIT License

## Key Features of This Static Prototype

- **Separate Role-Based Login Screen** — Simulated Phone/ID + PIN login with 1-click Demo Sign-In for all 3 roles and a header role switcher.
- **Heritage Deep Paddy Green (Light) & Warm Night-Loam / Harvest Gold (Dark Mode)** — Earthy agrarian color palettes without cold blue-black contrast clash.
- **Instant Bilingual Toggle (`বাংলা` / `EN`)** — Complete translation across all 3 portals, SVG charts, and modals.
- **Zero Build Step** — Pure static HTML, Tailwind CSS (CDN), and vanilla JavaScript.

## AI & Third-Party Tools Disclosure (Section 7.2)

- **Sample Leaf Images (`assets/rice-*.jpg`):** AI-generated sample specimen images labeled `"Sample • AI-Generated"` (`নমুনা • এআই ছবি`) for Round 1 UI demonstration.
- **Frontend UI Tooling:** Tailwind CSS (CDN), Lucide Icons, Google Fonts (`Noto Sans Bengali`, `Plus Jakarta Sans`), and AI coding assistance used to build the static Round 1 UI prototype.

## Running Locally

Open `index.html` directly or serve statically:

```bash
npx serve .
```
