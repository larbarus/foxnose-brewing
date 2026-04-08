import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const approvals = [
  {
    label: "Gårdsförsäljningstillstånd",
    detail: "Farm Sales License — per Swedish law effective 2025-06-01",
  },
  {
    label: "Kommunalt tillstånd",
    detail: "Municipal Permit — Cream Island municipality",
  },
  {
    label: "Livsmedelsverket-registrering",
    detail: "Swedish Food Agency registration",
  },
  {
    label: "Folkhälsomyndigheten-godkännande",
    detail: "Swedish Public Health Agency compliance",
  },
]

export function Compliance() {
  return (
    <section id="compliance" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="uppercase mb-4 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#FFA406', fontSize: 'clamp(4.5rem, 9vw, 6rem)' }}>
          THE LEGAL
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
          Foxnose Brewing operates fully within the Swedish gårdsförsäljning
          framework introduced on 1 June 2025, which permits licensed farm
          producers to sell their own alcohol directly to visitors on-site.
        </p>
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-muted-foreground uppercase tracking-widest">
              Regulatory Approvals
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {approvals.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-muted-foreground text-xs">{item.detail}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
