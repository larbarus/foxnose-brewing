import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { Beers } from "@/components/beers"
import { Merch } from "@/components/merch"

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Beers />
      <Merch />
    </main>
  )
}
