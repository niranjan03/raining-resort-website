# Raining Resort — Luxury Hotel Website & 4 Home Page Concepts

A refined, responsive luxury resort website for **Raining Resort (Igatpuri, Maharashtra)** inspired by the deep forest green and brushed gold `RR` crest logo.

To help the client evaluate and select the strongest visual direction, this project includes **4 completely distinct Home Page designs** — each with its own **color palette**, **layout architecture**, **header**, **hero composition**, **card style**, and **footer** — accessible seamlessly via the floating **Concept Switcher** pill at the bottom-right corner of the screen or directly by URL route.

---

## Brand Identity Foundation (From Logo)

| Role | Color Name | Hex Code |
| :--- | :--- | :--- |
| Primary Dark Green | Deep Forest | `#052A0B` / `#0E3614` |
| Gold Accent | Brushed Crest Gold | `#C4933A` / `#C9A24D` |
| Light Background | Morning Mist | `#F3F7F6` |
| Supporting Text | Deep Slate Pine | `#122624` |
| Soft Border | Misty Sage Border | `#CFE0DC` |
| Card Surfaces | Pure White | `#FFFFFF` |

**Typography** (Google Fonts):
- **Display / Headings:** `Cormorant Garamond` (luxury high-contrast serif)
- **Crest & Ceremonial Labels:** `Cinzel` (engraved heritage capitals)
- **Body & UI:** `Plus Jakarta Sans` (crisp modern sans-serif)

---

## Detailed Guide to the 4 Home Page Concepts

### Quick Comparison Matrix

| Feature | Home 01 · Emerald Sanctuary | Home 02 · Royal Crest | Home 03 · Ivory Conservatory | Home 04 · Monsoon Obsidian |
| :--- | :--- | :--- | :--- | :--- |
| **Route** | `/` | `/home-2` | `/home-3` | `/home-4` |
| **Source File** | `src/pages/Home.jsx` | `src/pages/HomeAlt.jsx` | `src/pages/HomeEditorial.jsx` | `src/pages/HomeObsidian.jsx` |
| **Mood / Positioning** | Flagship green-and-gold luxury sanctuary | Moody, regal heritage estate & weddings | Warm, serene editorial boutique retreat | Sleek modern architectural design hotel |
| **Primary Canvas** | `#F3F7F6` (Light Mist) | `#041E08` (Midnight Pine) | `#FAF7F2` (Warm Alabaster) | `#121614` + `#EBF0EC` alternating bands |
| **Primary Accent** | `#C4933A` / `#C9A24D` (Gold) | `#D4A843` / `#F0C764` (Antique Gold) | `#9E6B43` (Terracotta Bronze) | `#D6BA7C` (Champagne) & `#7C9A86` (Sage) |
| **Header Style** | Transparent glass transitioning on scroll to frosted mist single-row bar | Two-tier heritage header with concierge top bar & **centered RR crest** | Minimalist boutique header with underlined *"Book a Stay"* CTA | **Floating detached capsule pill** navbar centered at top |
| **Hero Layout** | Full-bleed edge-to-edge hero with bottom floating check-in/out ribbon | Centered double-gold-bordered poster hero | Asymmetric **60/40 split** hero with tall arched rainforest frame | Full-screen hero + live **climate / estate bento card** |
| **Geometry** | Refined rounded cards (`rounded-2xl` / `rounded-3xl`) | Sharp architectural frames with double gold hairlines | Airy borderless editorial photography with crisp sharp corners | Bold bento grids & high-contrast dark/light rounded sections |
| **Footer Style** | Deep forest green multi-column footer + top gold CTA banner | Centered **monolithic crest footer** flanked by gold rules | Warm alabaster footer with **oversized subtle serif wordmark** | Minimalist **hairline CSS grid** dark footer with bold CTA block |

---

### 1. Home 01 — **Emerald Sanctuary** (`/`)
> **Recommended Flagship Direction** — Directly honors the exact client brand palette.

- **Palette:** `#052A0B` / `#0E3614` (Primary Green), `#C4933A` / `#C9A24D` (Gold), `#F3F7F6` (Light Mist), `#FFFFFF` (Surfaces), `#CFE0DC` (Borders), `#122624` (Text).
- **Header:** Starts transparent over the rainforest hero for cinematic immersion, then smoothly transitions to a frosted `#F3F7F6/95` bar with a `#CFE0DC` border on scroll. Includes a mobile drawer menu.
- **Hero:** Full-bleed luxury pool photograph with the headline *"Stay Where the Rain Meets Luxury"*, gold gradient primary CTA, white hairline secondary button, and a bottom floating glass strip showing Check-In, Check-Out, NH-3 Location, and Guest Rating.
- **Highlights:**
  - Alternating 50/50 About stories with overlapping dark-green/gold stat badges (`18 Acres`, `36 Suites`).
  - Interactive category-filtered Rooms & Suites grid (`All`, `Luxury Suites`, `Rainforest Rooms`, `Family Rooms`) with amenity pills.
  - 6-card Facilities & Experiences grid with overlaid icons and duration badges.
  - Dramatic full-width `#052A0B` dining spotlight featuring signature dishes & flexible meal plans.
  - Rounded guest review cards, stats summary strip, responsive masonry gallery with lightbox, and split Contact & Booking panel with map.
- **Footer:** Deep `#052A0B` 4-column layout topped by a rich `#0E3614` conversion CTA banner and social icons.
- **Best For:** Broad luxury appeal — seamlessly speaks to couples, families, weekend travelers, and corporate/wedding groups while staying 100% faithful to the logo colors.

---

### 2. Home 02 — **Royal Crest** (`/home-2`)
> **Moody Heritage Luxury** — Evokes a candlelit palace or grand colonial hill estate.

- **Palette:** `#041E08` (Deep Pine Canvas), `#0C2E12` (Card Surface), `#D4A843` / `#F0C764` (Antique Gold), `#E8E2D2` (Champagne Cream text), `#B7C4B9` (Muted Sage text).
- **Header:** Classic two-tier hotel header with a slim concierge announcement bar (location, phone, GPS coordinates) above a symmetrical split navigation bar centered on the circular gold `RR` crest emblem.
- **Hero:** Symmetrical centered poster composition enclosed in a decorative **double gold hairline frame**, paired with `Cinzel` ceremonial typography and a full-width gold-bordered statistics ribbon immediately underneath.
- **Highlights:**
  - Sharp architectural frames with gold divider lines throughout every section.
  - Numbered (`01`–`06`) experience itinerary cards with crisp framed thumbnail photography.
  - Double-bordered fine dining menu feature styled like a printed tasting card.
  - Regal serif pull-quote testimonials with gold quote marks.
  - Dark-tinted map and square gold-bordered reservation desk form.
- **Footer:** Monolithic centered crest footer on `#021305` with horizontal gold fade rules flanking the oversized `RR` logo and stacked pill contact badges.
- **Best For:** Positioning Raining Resort primarily as an **ultra-luxury destination wedding venue, gala estate, and romantic twilight retreat**.

---

### 3. Home 03 — **Ivory Conservatory** (`/home-3`)
> **Warm Editorial Boutique** — Inspired by global luxury magazines & calm botanical sanctuaries.

- **Palette:** `#FAF7F2` (Warm Alabaster), `#F0EBE1` (Sand Soft Tint), `#FFFFFF` (Surfaces), `#2C3E2D` (Botanical Olive), `#9E6B43` (Terracotta Bronze), `#DED7C9` (Linen Border).
- **Header:** Quiet, spacious editorial bar with left-aligned logo and navigation links, understated contact number on desktop, and a minimalist underlined *"Book a Stay"* CTA.
- **Hero:** **Asymmetric 60/40 split** — generous alabaster whitespace and large italicized serif headline on the left, balanced against a tall **arched rainforest canopy photograph** with a floating monsoon note card on the right.
- **Highlights:**
  - Magazine-style offset chapters (`Chapter 01`, `Chapter 02`) on warm `#F0EBE1` spreads.
  - Clean portrait room photography with minimal hairline borders and underline category tabs.
  - Airy horizontal-row experience list with direct concierge booking prompts.
  - Sunlit farm-to-table dining showcase and serene white-framed photography gallery.
- **Footer:** Warm `#F0EBE1` footer punctuated by an **oversized muted serif "Raining Resort" watermark** spanning the full width.
- **Best For:** Wellness-focused travelers, boutique staycation seekers, nature lovers, and guests looking for calm, understated sophistication.

---

### 4. Home 04 — **Monsoon Obsidian** (`/home-4`)
> **Modern Architectural** — Sleek, contemporary design-hotel aesthetic with high contrast.

- **Palette:** `#121614` (Obsidian Slate), `#1B211E` (Elevated Surface), `#EBF0EC` (Alternating Mist Light Bands), `#7C9A86` (Sage Moss), `#D6BA7C` (Brushed Champagne).
- **Header:** **Floating detached capsule pill** navbar centered at the top edge (`backdrop-blur-xl`), creating an iconic modern boutique-hotel signature.
- **Hero:** Full-screen atmospheric hero pairing a large minimalist headline with a live-style **Estate Conditions bento card** (`Misty Ridge · 21°C`, drive time from Mumbai, heated pool temperature, elevation).
- **Highlights:**
  - Bold visual rhythm alternating between dark slate (`#121614`) and bright mist (`#EBF0EC`) sections.
  - Asymmetric **bento grid** for Facilities & Experiences (large hero spa tile paired with supporting cards).
  - Edge-to-edge tight architectural photo mosaic gallery with hover reveal captions.
  - Stylized dark-mode map preview alongside a sleek obsidian-themed booking form.
- **Footer:** Structured CSS hairline-grid dark footer on `#0B0E0C` featuring a prominent *"Reserve Your Escape"* call-to-action cell.
- **Best For:** Design-forward urban travelers from Mumbai & Pune, millennial luxury couples, and contemporary architectural branding.

---

## Shared Sections & Interactive Features (Across All 4 Home Pages)

Every home page includes **all required sections** for an accurate side-by-side client evaluation:
- **Header:** Brand logo on the left (centered in Royal Crest), navigation (`Home`, `Rooms`, `Dining`, `Experiences`, `Gallery`, `Contact`), booking button, and accessible mobile menu.
- **Hero:** Headline *"Stay Where the Rain Meets Luxury"*, supporting copy, *"Book Your Stay"* primary CTA, and *"Explore Rooms"* secondary CTA.
- **About:** Resort introduction with alternating image-and-content stories highlighting nature, wellness, dining, and hospitality.
- **Rooms & Suites:** 6 curated room types across `Luxury Suites`, `Rainforest Rooms`, and `Family Rooms` with interactive category filters, pricing, capacity, amenities, and booking buttons.
- **Facilities & Experiences:** Spa & wellness, guided rainforest walks, fine dining, indoor/outdoor pools, yoga & rain-view terraces, and curated local Igatpuri excursions.
- **Dining:** Restaurant photography, *The Canopy Room & Hearth* signature dishes, flexible meal plans (`EP`, `CP`, `MAP`, `AP`), and table reservation CTA.
- **Testimonials & Statistics:** Verified-style guest review cards with 5-star ratings plus estate KPIs (`18 Acres`, `36 Suites`, `4.9 / 5`, `100% Rainwater-Harvested`).
- **Gallery & Lightbox:** Filterable responsive masonry grid (`Rooms`, `Dining`, `Spa`, `Landscapes`, `Activities`) with smooth keyboard-friendly lightbox (`←` / `→` arrows, `Esc` to close).
- **Contact & Booking:** Reusable form with check-in/check-out date selection, guest count, room preference, meal plan, special requests, simulated loading state, confirmation screen, contact details, and embedded OpenStreetMap location view for NH-3 Ghoti, Igatpuri.
- **Booking Modal:** Triggered from any header, room, dining, experience, or footer CTA with `Esc` close support and confirmation receipt.
- **Floating Concept Switcher:** Compact collapsible switcher in the bottom-right corner lets the client toggle between all 4 designs from any page.

---

## Secondary Pages

Dedicated pages remain connected and refreshed in the primary green-and-gold design system:
- `/room` — Full rooms & suites catalog with interactive meal plan selector
- `/experience` — Filterable experiences directory
- `/banquet` — Destination weddings, *Cloud Glass Pavilion*, and *Cedar Retreat Hall*
- `/about` — Estate heritage & sustainability stats
- `/contact` — Full directions, phone links, map, and booking inquiry desk

---

## Running Locally & Building

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run oxlint
```

---

## How to Set the Client's Chosen Home Page as Default

Once the client picks a favorite design, open `src/App.jsx` and map the winning component to `path="/"` (and optionally remove the other routes and `<ConceptSwitcher />`):

- Keep **Emerald Sanctuary:** already at `/` (`Home`)
- Promote **Royal Crest:** swap `<Route path="/" element={<HomeAlt ... />} />`
- Promote **Ivory Conservatory:** swap `<Route path="/" element={<HomeEditorial ... />} />`
- Promote **Monsoon Obsidian:** swap `<Route path="/" element={<HomeObsidian ... />} />`

---

## Resort Contact Details Configured

- **Address:** Gut No. 89, Village Balayduri, 500 metres before Ghoti toll naka, Mumbai–Nashik Highway (NH-3), Igatpuri 422402
- **Phones:** `+91 98211 20232` · `+91 80100 10572`
- **Email:** `Rainingresort@gmail.com`
- **Desk Hours:** Daily, 07:00 AM – 10:00 PM IST
