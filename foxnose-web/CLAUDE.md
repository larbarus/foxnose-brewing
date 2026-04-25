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
