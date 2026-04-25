# Fox Walk Animation — Design Spec

**Datum:** 2026-04-25  
**Projekt:** foxnosebrewing.com (Next.js 16 / Tailwind / TypeScript)

---

## Syfte

Räven i `FOX10s.mp4` animeras in från höger och ut till vänster längs baslinjen på sidan, en gång per sidladdning. Den är osynlig utanför det vita innehållsområdet — inte via fade utan via `overflow: hidden`. Ingen JavaScript krävs för grundanimationen.

---

## Asset

- **Källa:** `/Users/larsb/Documents/LARS-MASTER-WORKSPACE/FOX10s.mp4`
- **Destination:** `foxnose-web/public/FOX10s.mp4`
- **Åtgärd:** Kopieras med `cp` innan commit (enligt projektkonvention)

---

## Komponent: `FoxWalk`

**Fil:** `components/fox-walk.tsx`

Monteras i `app/page.tsx` direkt efter `<Hero />`, utanför alla andra layout-containers.

### Wrapper-element
```
position: relative
width: 100%
overflow: hidden
pointer-events: none
height: [rävens höjd i videon]px
```

### Video-element
```
position: absolute
bottom: 0
autoplay
muted
playsInline
loop={false}
animation: foxwalk 14s linear 0.3s 1 forwards
```

### CSS Keyframe
```css
@keyframes foxwalk {
  from { transform: translateX(110vw); }
  to   { transform: translateX(-110vw); }
}
```

---

## Rörelseprincipen (motion design)

**Easing: linear** — djur rör sig i konstant takt. Ease-in-out är mekanisk och artificiell för organisk rörelse.

**Varaktighet: 14s** — ger videons 10s plats att spelas igenom medan rörelsen pågår.

**Delay: 0.3s** — sidan hinner rendera klart innan räven börjar röra sig.

**Iteration: 1, fill-mode: forwards** — spelar igenom en gång, stannar sedan. Räven är borta och tar inte upp utrymme.

**Synlighet via klippning, inte opacity** — wrappern med `overflow: hidden` är det enda som avgör när räven syns. Den dyker upp när den korsar vänster kant av containern, försvinner när den passerar höger. Inga fades, inga triggers, ingen logik.

---

## CLAUDE.md — Motion Design-kunskapsbas

En `CLAUDE.md` skapas i `foxnose-web/` (eller uppdateras) med en sektion för motion design som kodifierar:

1. **Linjär easing för organisk rörelse** — aldrig ease-in-out på levande varelser
2. **Overflow-klippning som synlighetslogik** — enklare och trovärdigare än opacity-fades
3. **Timing baseras på naturligt tempo** — matcha animationens inneboende rytm
4. **`pointer-events: none` på dekorativa element** — blockerar aldrig interaktion
5. **`muted` + `playsInline`** — krävs för autoplay i alla browsers
6. **Inga loopar på berättande animationer** — en räv som springer förbi en gång är magisk; tio gånger är irriterande

---

## Filer som berörs

| Fil | Åtgärd |
|-----|--------|
| `public/FOX10s.mp4` | Kopieras från workspace-root |
| `components/fox-walk.tsx` | Skapas (ny) |
| `app/page.tsx` | `<FoxWalk />` monteras efter `<Hero />` |
| `CLAUDE.md` | Ny sektion: Motion Design |
| `.gitignore` | `.superpowers/` läggs till |

---

## Avgränsningar

- Ingen "visas bara en gång"-logik med localStorage i första iteration — räven spelar varje sidladdning, stannar sedan.
- Ingen scroll-trigger.
- Ingen Framer Motion.
- Räven interagerar inte med övriga element.
