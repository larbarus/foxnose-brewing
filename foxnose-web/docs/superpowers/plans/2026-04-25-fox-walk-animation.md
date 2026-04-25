# Fox Walk Animation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Räven i `FOX10s.mp4` animeras automatiskt från höger till vänster längs sidans baslinje vid sidladdning — osynlig utanför det vita innehållsområdet via `overflow: hidden`, ingen JavaScript, ren CSS.

**Architecture:** En ny `FoxWalk`-komponent monteras i `page.tsx` direkt under `<Hero />`. Wrappern har `overflow: hidden` och `position: relative` — räven klipps automatiskt vid kanterna. CSS-animationen `foxSlide` definieras i `globals.css` med `transform: translateX` (GPU-accelererad). Videon spelas med `autoplay muted playsInline` och loopar inte.

**Tech Stack:** Next.js 16, Tailwind CSS v4, TypeScript, CSS keyframes (ingen Framer Motion)

---

## Filer

| Fil | Åtgärd |
|-----|--------|
| `public/FOX10s.mp4` | Kopieras från workspace-root |
| `app/globals.css` | Uppdatera `@keyframes foxSlide` till `transform`-baserad |
| `components/fox-walk.tsx` | Skapas (ny komponent) |
| `app/page.tsx` | Importera och montera `<FoxWalk />` efter `<Hero />` |
| `.gitignore` | Lägg till `.superpowers/` |

---

## Task 1: Kopiera video-asset och uppdatera .gitignore

**Files:**
- Modify: `.gitignore`
- Create: `public/FOX10s.mp4` (kopieras)

- [ ] **Steg 1: Kopiera videon till public/**

```bash
cp /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOX10s.mp4 /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE/foxnose-web/public/FOX10s.mp4
```

Verifiera:
```bash
ls -lh /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE/foxnose-web/public/FOX10s.mp4
```
Förväntat: filen syns med en storlek > 0.

- [ ] **Steg 2: Lägg till .superpowers/ i .gitignore**

Öppna `.gitignore` och lägg till i slutet:

```
# superpowers brainstorm sessions
.superpowers/
```

- [ ] **Steg 3: Commit**

```bash
cd /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE
git add foxnose-web/public/FOX10s.mp4 foxnose-web/.gitignore
git commit -m "feat: add FOX10s.mp4 asset and ignore .superpowers/"
```

---

## Task 2: Uppgradera CSS-animationen i globals.css

**Files:**
- Modify: `app/globals.css`

Befintlig animation använder `left`-property (inte GPU-accelererad). Vi ersätter med `transform: translateX`.

- [ ] **Steg 1: Ersätt @keyframes foxSlide i globals.css**

Nuvarande kod (rad 52–55):
```css
@keyframes foxSlide {
  from { left: 100%; }
  to   { left: -300%; }
}
```

Ersätt med:
```css
@keyframes foxSlide {
  from { transform: translateX(110vw); }
  to   { transform: translateX(-110vw); }
}
```

- [ ] **Steg 2: Verifiera att globals.css ser korrekt ut**

Kontrollera att `@keyframes foxSlide` nu innehåller `transform: translateX` och att ingen annan del av filen är påverkad.

- [ ] **Steg 3: Commit**

```bash
cd /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE
git add foxnose-web/app/globals.css
git commit -m "perf: use transform translateX in foxSlide keyframe (GPU-accelerated)"
```

---

## Task 3: Skapa FoxWalk-komponenten

**Files:**
- Create: `components/fox-walk.tsx`

Ingen testmiljö finns i projektet — verifiering sker visuellt i webbläsaren (Task 4).

- [ ] **Steg 1: Skapa components/fox-walk.tsx**

```tsx
export function FoxWalk() {
  return (
    <div
      className="relative w-full overflow-hidden pointer-events-none"
      style={{ height: "120px" }}
    >
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        src="/FOX10s.mp4"
        autoPlay
        muted
        playsInline
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "120px",
          width: "auto",
          animation: "foxSlide 14s linear 0.3s 1 forwards",
        }}
      />
    </div>
  )
}
```

> **Notering om höjd:** `120px` är ett utgångsvärde. Justera efter att ha sett videon i webbläsaren — sätt höjden så att räven fyller wrappern utan att klippas vertikalt.

- [ ] **Steg 2: Commit**

```bash
cd /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE
git add foxnose-web/components/fox-walk.tsx
git commit -m "feat: add FoxWalk component with CSS-driven video animation"
```

---

## Task 4: Montera FoxWalk i page.tsx

**Files:**
- Modify: `app/page.tsx`

- [ ] **Steg 1: Importera och montera FoxWalk**

Nuvarande `page.tsx`:
```tsx
import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { Beers } from "@/components/beers"
import { Merch } from "@/components/merch"
import { Compliance } from "@/components/compliance"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="pt-20">
      <Nav />
      <Hero />
      <Beers />
      <Merch />
      <Compliance />
      <Testimonials />
      <Footer />
    </main>
  )
}
```

Ny version:
```tsx
import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { FoxWalk } from "@/components/fox-walk"
import { Beers } from "@/components/beers"
import { Merch } from "@/components/merch"
import { Compliance } from "@/components/compliance"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="pt-20">
      <Nav />
      <Hero />
      <FoxWalk />
      <Beers />
      <Merch />
      <Compliance />
      <Testimonials />
      <Footer />
    </main>
  )
}
```

- [ ] **Steg 2: Starta dev-servern och verifiera visuellt**

```bash
cd /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE/foxnose-web && npm run dev
```

Öppna `http://localhost:3000` i webbläsaren. Kontrollera:
- Räven syns inte initialt (väntar 0.3s)
- Räven kliver in från höger, rör sig jämnt (linjär rörelse) längs baslinjen
- Räven klipps vid sidans kanter — ingen fade
- Räven stannar efter att ha passerat igenom (loopas inte)
- Sidan är klickbar ovanför räven (pointer-events: none fungerar)

Justera `height` i `fox-walk.tsx` om räven klipps vertikalt — öka tills hela räven syns.

- [ ] **Steg 3: Commit**

```bash
cd /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE
git add foxnose-web/app/page.tsx
git commit -m "feat: mount FoxWalk component after Hero section"
```

---

## Task 5: Skapa CLAUDE.md motion design-sektion

**Files:**
- Modify: `foxnose-web/CLAUDE.md`

Nuvarande `CLAUDE.md` innehåller bara `@AGENTS.md`. Vi lägger till en sektion för motion design som kodifierar principerna för framtida animationsarbete.

- [ ] **Steg 1: Uppdatera CLAUDE.md**

Nuvarande innehåll:
```
@AGENTS.md
```

Ny version:
```
@AGENTS.md

## Motion Design

Principer för all animation på foxnosebrewing.com:

1. **Linjär easing för organisk rörelse** — Djur och naturliga rörelser animeras alltid med `linear` easing. `ease-in-out` är mekaniskt och artificiellt för levande varelser.

2. **Overflow-klippning som synlighetslogik** — Använd `overflow: hidden` på en wrapper för att styra när ett element syns. Enklare och mer övertygande än opacity-fades.

3. **`transform: translateX` framför `left/right`** — Positionsanimationer ska alltid använda `transform` för GPU-acceleration. Animering av `left`, `right`, `top`, `bottom` triggar layout-reflow.

4. **`pointer-events: none` på dekorativa element** — Animerade dekorationer ska aldrig blockera användarinteraktion.

5. **`muted` + `playsInline` krävs för autoplay** — Alla `<video>`-element med `autoPlay` måste ha `muted` och `playsInline` för att fungera i Safari och mobila browsers.

6. **Berättande animationer loopas inte** — En räv som springer förbi en gång skapar magi. En loopad räv skapar irritation. Sätt `loop={false}` och `animation-iteration-count: 1`.

7. **Animationshöjd matchar contenthöjden** — Wrapperns höjd ska matcha elementets naturliga höjd exakt. Overflow-klippning fungerar bara om inget vertikalt bortklipps ofrivilligt.
```

- [ ] **Steg 2: Commit**

```bash
cd /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE
git add foxnose-web/CLAUDE.md
git commit -m "docs: add motion design principles to CLAUDE.md"
```

---

## Task 6: Deploy till Vercel production

- [ ] **Steg 1: Deploya**

```bash
cd /Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOXNOSE/foxnose-web && vercel --prod
```

- [ ] **Steg 2: Verifiera på live-sajten**

Öppna `https://foxnosebrewing.com` och bekräfta att räven rör sig på den skarpa sajten.

Om gammal cache visas:
```bash
vercel --prod --force
```
