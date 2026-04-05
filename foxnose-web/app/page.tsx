import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { Beers } from "@/components/beers"
import { Merch } from "@/components/merch"
import { Compliance } from "@/components/compliance"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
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
