import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { FeaturedDishes } from "@/components/featured-dishes"
import { MenuCards } from "@/components/menu-cards"
import { Reviews } from "@/components/reviews"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#05030a] via-[#12081f] via-40% to-[#000000]">
      <Navbar />
      <Hero />
      <About />
      <FeaturedDishes />
      <MenuCards />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
