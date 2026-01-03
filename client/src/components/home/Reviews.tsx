import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

const reviews = [
  {
    name: "Sarah Jenkins",
    rating: 5,
    text: "Absolutamente impresionante. La mejor experiencia gastronómica en Crossville. El filete estaba cocinado a la perfección y el servicio fue impecable.",
  },
  {
    name: "Michael Torres",
    rating: 5,
    text: "Un lugar mágico para una cena romántica. El ambiente, la música suave y la comida... todo fue excepcional.",
  },
  {
    name: "Emily Clark",
    rating: 4,
    text: "Delicioso menú de cócteles y postres increíbles. Definitivamente volveré por el volcán de chocolate.",
  },
  {
    name: "David Ross",
    rating: 5,
    text: "La atención al detalle es increíble. Desde que entras hasta que sales te hacen sentir especial. ¡Altamente recomendado!",
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-[#2E2E2E] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase block mb-2">Testimoniales</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white">Lo Que Dicen Nuestros Clientes</h2>
        </div>

        <Carousel 
          plugins={[Autoplay({ delay: 5000 })]}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-4">
                <Card className="bg-white/5 border-none text-white h-full">
                  <CardContent className="p-8 flex flex-col h-full">
                    <Quote className="text-secondary mb-4 opacity-50 h-8 w-8" />
                    <p className="text-gray-300 italic mb-6 flex-grow leading-relaxed">"{review.text}"</p>
                    <div className="flex items-center justify-between mt-auto border-t border-white/10 pt-4">
                      <div>
                        <h4 className="font-serif font-bold text-lg">{review.name}</h4>
                        <div className="flex text-secondary text-sm">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "opacity-30"} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex bg-white/10 border-none text-white hover:bg-white/20" />
          <CarouselNext className="hidden md:flex bg-white/10 border-none text-white hover:bg-white/20" />
        </Carousel>

        <div className="text-center mt-12">
           <div className="flex justify-center items-center gap-2 text-2xl font-serif text-secondary mb-2">
             4.8 <Star fill="currentColor" />
           </div>
           <p className="text-gray-400 text-sm">Promedio basado en 1,200+ reseñas en Google y TripAdvisor</p>
        </div>
      </div>
    </section>
  );
}
