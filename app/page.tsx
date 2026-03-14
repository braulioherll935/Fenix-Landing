import { Hero } from "@/components/hero"
import { Specialties } from "@/components/specialties"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Specialties />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
