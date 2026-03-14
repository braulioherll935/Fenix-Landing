import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    title: "Ambiente agradable y vista espectacular",
    content: "Un lugar tranquilo con una vista increíble de la ciudad. Perfecto para relajarse mientras disfrutas de una buena comida.",
  },
  {
    title: "Desayunos accesibles y buen servicio",
    content: "Una excelente opción para desayunar o comer a la carta. El ambiente rústico tipo cabaña y la vista hacen que la experiencia sea muy agradable.",
  },
  {
    title: "Atención extraordinaria y comida sabrosa",
    content: "La atención del personal destaca desde que llegas. La comida tiene muy buen sabor y el clima del cerro hace que el lugar se sienta aún más especial.",
  }
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-[0.2em] text-sm mb-4 font-light">
            Experiencias
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Lo que dicen nuestros visitantes
          </h2>
          <div className="w-16 h-[1px] bg-primary mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg relative overflow-hidden"
            >
              <CardContent className="p-8">
                {/* Quote icon */}
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                
                <h3 className="font-serif text-lg sm:text-xl text-foreground mb-3 text-balance">
                  {testimonial.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  {testimonial.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
