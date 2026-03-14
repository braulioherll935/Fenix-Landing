import { MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="text-center mb-12">
          <h3 className="font-serif text-3xl sm:text-4xl mb-2">Fenix</h3>
          <div className="w-16 h-[1px] bg-background/30 mx-auto" />
        </div>
        
        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          {/* Address */}
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-background/10 flex items-center justify-center">
              <MapPin className="h-5 w-5" />
            </div>
            <h4 className="font-serif text-lg mb-3">Dirección</h4>
            <p className="text-background/70 leading-relaxed">
              Ocotillos 23<br />
              49064 Ciudad Guzmán, Jalisco
            </p>
          </div>
          
          {/* Phone */}
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-background/10 flex items-center justify-center">
              <Phone className="h-5 w-5" />
            </div>
            <h4 className="font-serif text-lg mb-3">Teléfono</h4>
            <a 
              href="tel:+523411221742" 
              className="text-background/70 hover:text-background transition-colors duration-200"
            >
              +52 341 122 1742
            </a>
          </div>
          
          {/* Hours */}
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-background/10 flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
            <h4 className="font-serif text-lg mb-3">Horario</h4>
            <div className="text-background/70 space-y-1 text-sm">
              <p>Lunes — Cerrado</p>
              <p>Martes a Jueves — 9:00 am a 5:00 pm</p>
              <p>Viernes a Domingo — 9:00 am a 10:00 pm</p>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Fenix. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
