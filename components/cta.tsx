import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-primary-foreground mb-6 text-balance">
          Vive la experiencia Fenix
        </h2>
        <p className="text-primary-foreground/80 text-lg sm:text-xl mb-4 font-light text-pretty">
          Disfruta de buena comida, una vista única y un ambiente relajado.
        </p>
        <p className="text-primary-foreground/70 mb-10 text-pretty">
          También puedes visitarnos y descubrir por qué cada vez más personas eligen Fenix para desayunar o comer.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="outline"
            className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300 px-8 py-6 text-base tracking-wide"
            asChild
          >
            <a href="tel:+523411221742">
              <Phone className="mr-2 h-5 w-5" />
              Llama ahora para reservar
            </a>
          </Button>
        </div>
        
        <p className="text-primary-foreground/60 text-sm mt-6">
          +52 341 122 1742
        </p>
      </div>
    </section>
  )
}
