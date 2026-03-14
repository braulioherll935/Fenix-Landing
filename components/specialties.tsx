import { Coffee, UtensilsCrossed, TreePine } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const specialties = [
  {
    icon: Coffee,
    title: "Desayunos que comienzan bien el día",
    description: "Empieza tu mañana con desayunos preparados al momento, con ingredientes frescos y recetas que combinan tradición y sabor. Desde opciones completas hasta platillos a la carta, ideales para disfrutar sin prisa."
  },
  {
    icon: UtensilsCrossed,
    title: "Cocina casera con sabor auténtico",
    description: "Nuestra comida a la carta está pensada para quienes buscan sabores reconfortantes y bien preparados. Cada platillo se sirve con dedicación, cuidando el sabor y la presentación."
  },
  {
    icon: TreePine,
    title: "Un lugar perfecto para relajarte",
    description: "Más que un restaurante, Pavino es un espacio para desconectarte. Su estilo rústico tipo cabaña, el aire fresco del cerro y la vista a la ciudad crean un ambiente único para disfrutar con amigos, familia o pareja."
  }
]

export function Specialties() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-[0.2em] text-sm mb-4 font-light">
            Lo que ofrecemos
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Nuestras Especialidades
          </h2>
          <div className="w-16 h-[1px] bg-primary mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialties.map((specialty, index) => (
            <Card 
              key={index} 
              className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg group"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <specialty.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-4 text-balance">
                  {specialty.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  {specialty.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
