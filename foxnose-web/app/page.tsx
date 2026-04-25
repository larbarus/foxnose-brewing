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
