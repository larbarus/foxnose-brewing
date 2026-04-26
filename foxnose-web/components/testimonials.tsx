import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

const testimonials = [
  {
    quote:
      "Pale Fox is unlike anything I've had from a Swedish micro — complex but incredibly drinkable.",
    name: "Erik S.",
    location: "Uppsala",
    initials: "ES",
  },
  {
    quote:
      "The tour of the brewery was the highlight of our summer. Genuine, passionate people.",
    name: "Anna L.",
    location: "Göteborg",
    initials: "AL",
  },
  {
    quote:
      "Of course, 10% alcohol gives Black Fox extra depth, but all the flavors are so nicely combined - coffee, chocolate crunch. The foam is perfect. Oh, so good!",
    name: "Mark A.",
    location: "Stockholm",
    initials: "MA",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="uppercase mb-16 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#FFA406', fontSize: 'clamp(4.5rem, 9vw, 6rem)' }}>
          THE WORD
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="flex flex-col">
              <CardContent className="flex flex-col gap-4 pt-6 flex-1">
                <p className="text-muted-foreground text-sm leading-relaxed italic flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <Separator />
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs bg-secondary text-secondary-foreground">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
