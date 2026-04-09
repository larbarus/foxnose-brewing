import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const beers = [
  {
    name: "Pale Fox",
    latin: "Vulpes pallida",
    style: "Amber Ale",
    notes:
      "Malty sweetness with notes of caramel and a clean bitter finish. A sessionable ale with depth.",
    abv: "~5.2% ABV",
    image: "/PALEfox.png",
  },
  {
    name: "Arctic Fox",
    latin: "Vulpes lagopus",
    style: "Lager Beer",
    notes:
      "Crisp, citrus-forward with a light refreshing body. Bright and easy-drinking with subtle spice.",
    abv: "~4.8% ABV",
    image: "/ARCTICfox.png",
  },
  {
    name: "Black Fox",
    latin: "Vulpes vulpes",
    style: "Imperial Stout",
    notes:
      "Roasted coffee and dark chocolate, smooth and full-bodied. Rich without being heavy.",
    abv: "10.1% ABV",
    image: "/BLACKfox.png",
  },
]

export function Beers() {
  return (
    <section id="beers" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="uppercase mb-16 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#FFA406', fontSize: 'clamp(4.5rem, 9vw, 6rem)' }}>
          THE BEERS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {beers.map((beer) => (
            <Card key={beer.name} className="flex flex-row overflow-hidden">
              {/* Vänstermarginal — fox-bild kant till kant */}
              <div className="w-28 shrink-0 self-stretch py-2 pl-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={beer.image}
                  alt={beer.name}
                  className="w-full h-full object-cover object-center rounded-lg"
                />
              </div>
              <div className="flex flex-col flex-1">
                <CardHeader className="px-2 pt-2 pb-1">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-xl font-bold">
                      {beer.name}
                      <span className="block text-sm font-light italic text-muted-foreground">{beer.latin}</span>
                    </CardTitle>
                    <Badge variant="outline" className="text-primary border-primary shrink-0">
                      {beer.style}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 flex-1 px-2 pb-2 pt-0">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {beer.notes}
                  </p>
                  <p className="text-primary font-mono text-sm mt-auto">
                    {beer.abv}
                  </p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
