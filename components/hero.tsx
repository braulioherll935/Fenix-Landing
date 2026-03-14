import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202026-03-10%20114136-CodWhmMUa77qMO4Q9eXqvZ2nBIxFAk.png')`
        }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <p className="text-white/90 uppercase tracking-[0.3em] text-sm mb-6 font-light">
          Ciudad Guzmán, Jalisco
        </p>
        
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight text-balance drop-shadow-lg">
          Fenix
        </h1>
        
        <div className="w-24 h-[1px] bg-white/50 mx-auto mb-6" />
        
        <p className="text-white/95 text-lg sm:text-xl md:text-2xl font-light mb-4 text-pretty drop-shadow-md">
          Donde la buena comida se encuentra con la mejor vista de Zapotlán
        </p>
        
        <p className="text-white/85 text-base sm:text-lg font-light mb-10 max-w-2xl mx-auto text-pretty">
          Un espacio tranquilo para desayunar, comer y disfrutar el momento
        </p>
        
        <Button 
          size="lg" 
          variant="outline"
          className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-foreground transition-all duration-300 px-8 py-6 text-base tracking-wide"
          asChild
        >
          <a href="tel:+523411221742">
            <Phone className="mr-2 h-5 w-5" />
            Llámanos
          </a>
        </Button>
      </div>
      
      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
    </section>
  )
}
