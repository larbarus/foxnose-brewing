# Foxnose Brewing — Homepage Design Spec

## Context

Foxnose Brewing Company is a microbrewery based in Voxnaes, Sweden, operating under the Swedish farm sales regulations (gårdsförsäljning) effective 2025-06-01. The homepage is the first digital presence for the brand — it needs to establish identity, present the beers, signal legal compliance, and invite visitors to the brewery.

**Stack:** Next.js (App Router) + Tailwind CSS v4 + shadcn/ui (new-york style, dark mode forced)  
**Deploy target:** Vercel (foxnosebrewing.com)

---

## Architecture

Single Next.js App Router project. One primary page (`app/page.tsx`) composed of section components. Dark mode forced globally — no toggle.

```
app/
  layout.tsx          — <html className="dark">, Geist font, TooltipProvider
  page.tsx            — imports and composes all sections
  globals.css         — theme overrides (background, primary/amber, card)
components/
  nav.tsx             — sticky top navigation
  hero.tsx            — full-viewport hero section
  beers.tsx           — three beer cards
  merch.tsx           — merchandise grid (coming soon)
  compliance.tsx      — legal compliance section
  testimonials.tsx    — three testimonial cards
  footer.tsx          — address, copyright
```

---

## Theme

Custom CSS variables in `globals.css` (`@theme inline`):

```css
--color-background: oklch(0.07 0 0);       /* #0a0a0a near-black */
--color-foreground: oklch(0.95 0.01 80);   /* warm off-white */
--color-primary: oklch(0.65 0.15 65);      /* amber/gold accent */
--color-primary-foreground: oklch(0.07 0 0);
--color-card: oklch(0.12 0 0);             /* slightly lighter black */
--color-border: oklch(0.22 0 0);
--font-sans: "Geist", "Geist Fallback", ui-sans-serif, system-ui, sans-serif;
--font-mono: "Geist Mono", "Geist Mono Fallback", ui-monospace, monospace;
```

Font variables on `<html>`, not `<body>` (avoids shadcn init circular reference bug).

---

## Sections

### 1. Nav (`components/nav.tsx`)
- Sticky top bar, `bg-background/80 backdrop-blur`
- Logo/wordmark left: "FOXNOSE" in tracking-widest
- Anchor links right using shadcn `Button variant="ghost"`: Beers · Merch · Compliance · Testimonials
- Mobile: collapse to hamburger using shadcn `Sheet`

### 2. Hero (`components/hero.tsx`)
- `min-h-screen flex items-center justify-center`
- Headline: *"Craft Beer, Rooted in Voxnaes"* — large, bold, uppercase tracking
- Subline: one sentence about the brewery (small-scale, farm-brewed, Voxnaes Sweden)
- Two shadcn `Button`s:
  - Primary: "Our Beers" → `#beers`
  - Outline: "Visit Us" → `#footer` (scrolls to address; placeholder until a dedicated contact section exists)
- Subtle amber gradient glow behind headline (`radial-gradient` in background)

### 3. Beers (`components/beers.tsx`) — `id="beers"`
- Section heading: "The Beers"
- Three shadcn `Card` components in a responsive grid (`grid-cols-1 md:grid-cols-3`)
- Each card:
  - Beer name (bold, large)
  - `Badge` with beer style (e.g., "Amber Ale")
  - Tasting notes paragraph
  - ABV placeholder (e.g., "~5.2% ABV")

**Beers:**

| Name | Style | Tasting Notes | ABV |
|---|---|---|---|
| Räven Röd | Amber Ale | Malty sweetness with notes of caramel and a clean bitter finish | ~5.2% |
| Voxnaes Vit | Wheat Beer | Hazy, citrus-forward with a light refreshing body | ~4.8% |
| Mörk Dal | Stout | Roasted coffee and dark chocolate, smooth and full-bodied | ~6.1% |

### 4. Merch (`components/merch.tsx`) — `id="merch"`
- Section heading: "Merchandise"
- Subheading: "Coming soon — visit us at the brewery"
- Grid of 4 placeholder items (`grid-cols-2 md:grid-cols-4`):
  - Foxnose T-Shirt
  - Pint Glass
  - Cap
  - Tote Bag
- Each item: shadcn `Card` with item name + `Badge variant="secondary"` showing "Coming Soon"
- No purchase functionality — items are display only

### 5. Compliance (`components/compliance.tsx`) — `id="compliance"`
- Section heading: "Licensed & Compliant"
- Intro paragraph explaining the new Swedish farm sales law (gårdsförsäljning) effective 2025-06-01
- shadcn `Card` containing a list of regulatory approvals, each with a green checkmark `Badge`:
  - Gårdsförsäljningstillstånd (Farm Sales License) — per lag (2024:xx) effective 2025-06-01
  - Kommunalt tillstånd (Municipal Permit) — Voxnaes municipality
  - Livsmedelsverket-registrering (Swedish Food Agency registration)
  - Folkhälsomyndigheten-godkännande (Public Health Agency compliance)
- Note: placeholder approval details — to be replaced with actual permit numbers

### 6. Testimonials (`components/testimonials.tsx`) — `id="testimonials"`
- Section heading: "What People Say"
- Three shadcn `Card` components (`grid-cols-1 md:grid-cols-3`)
- Each card: quote text, `Separator`, `Avatar` + name + location
- Placeholder testimonials:
  1. *"Räven Röd is unlike anything I've had from a Swedish micro — complex but incredibly drinkable."* — Erik S., Stockholm
  2. *"The tour of the brewery was the highlight of our summer. Genuine, passionate people."* — Anna L., Göteborg
  3. *"Mörk Dal pairs beautifully with smoked meats. A stout that belongs on any craft list."* — Jonas M., Uppsala

### 7. Footer (`components/footer.tsx`) — `id="footer"`
- `Separator` above footer
- Left: "Foxnose Brewing Co. · Voxnaes, Sweden"
- Right: "© 2025 Foxnose Brewing. All rights reserved."
- Centered below: foxnosebrewing.com

---

## shadcn Components Required

```bash
npx shadcn@latest init -d
npx shadcn@latest add button card badge avatar separator sheet
```

---

## Verification

1. `npm run dev` — confirm all sections render without errors
2. Dark background (#0a0a0a) visible across all sections
3. Amber accent color on primary buttons and beer style badges
4. Beer cards display all three beers with correct names and tasting notes
5. Merch cards show "Coming Soon" badge, no buy buttons
6. Compliance card lists all four regulatory items with checkmark badges
7. Testimonials show three quotes with avatar attribution
8. Nav anchor links scroll to correct sections
9. Mobile: nav collapses to Sheet, grid stacks to single column
10. `npm run build` — no TypeScript or build errors
11. Deploy to Vercel preview — confirm live at preview URL
