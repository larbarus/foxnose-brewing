import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const items = [
  { name: "Foxnose T-Shirt", image: "/FOXtee.png", status: "Buy now" },
  { name: "Pint Glass", image: "/FOXglass.png", status: "Out of stock" },
  { name: "Cap", image: "/FOXcap.png", status: "Out of stock" },
  { name: "Tote Bag", image: "/FOXtote.png", status: "Buy now" },
]

export function Merch() {
  return (
    <section id="merch" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="uppercase mb-4 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#FFA406', fontSize: 'clamp(4.5rem, 9vw, 6rem)' }}>
          THE MERCH
        </h2>
        <p className="text-muted-foreground text-center mb-16">
          Coming soon — visit us at the brewery
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item) => (
            <Card key={item.name} className="flex flex-col items-center text-center py-8 px-4 gap-4">
              <CardContent className="p-0 flex flex-col items-center gap-3">
                {item.image && (
                  <div className="w-full mb-2 overflow-hidden" style={{ aspectRatio: '3 / 2' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover object-center" />
                  </div>
                )}
                <p className="font-medium text-sm">{item.name}</p>
                <Badge variant="secondary">{item.status}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
