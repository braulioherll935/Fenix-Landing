export function About() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <p className="text-accent uppercase tracking-[0.2em] text-sm mb-4 font-light">
              Nuestra Historia
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-6">
              Sobre Nosotros
            </h2>
            <div className="w-16 h-[1px] bg-primary mb-8" />
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-pretty">
                En Fenix creemos que la comida se disfruta más cuando el ambiente invita a quedarse. Nuestro restaurante nació con la idea de ofrecer un lugar tranquilo donde las personas puedan disfrutar de buenos alimentos, una vista privilegiada de Zapotlán y una atención cercana.
              </p>
              <p className="text-pretty">
                Cada detalle está pensado para que tu visita sea agradable: desde el ambiente acogedor hasta los pequeños gestos que hacen especial cada momento.
              </p>
              <p className="text-pretty">
                Ya sea para un desayuno relajado, una comida con amigos o una celebración especial, Fenix es un lugar al que siempre querrás regresar.
              </p>
            </div>
          </div>
          
          {/* Decorative Element */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 bg-secondary/20 rounded-full flex items-center justify-center">
                <div className="w-48 h-48 sm:w-64 sm:h-64 bg-secondary/30 rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-serif text-5xl sm:text-6xl text-secondary mb-2">F</p>
                    <p className="text-secondary/80 uppercase tracking-[0.2em] text-xs sm:text-sm">
                      Fenix
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-2 border-accent/40 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
