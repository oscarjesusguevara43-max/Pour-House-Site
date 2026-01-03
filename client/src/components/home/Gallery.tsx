import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Maximize2, X } from "lucide-react";
import restaurantInterior from "@assets/stock_images/interior_of_a_sophis_e6e2664c.jpg";
import cocktail from "@assets/stock_images/gourmet_cocktail_dri_e771643b.jpg";
import dessert from "@assets/stock_images/delicious_chocolate__2902ce6b.jpg";
import steak from "@assets/generated_images/elegant_dark_moody_gourmet_steak_dish.png";

const images = [
  { src: steak, alt: "Plato Signature", span: "md:col-span-2 md:row-span-2" },
  { src: restaurantInterior, alt: "Ambiente", span: "md:col-span-1 md:row-span-1" },
  { src: cocktail, alt: "Cócteles Artesanales", span: "md:col-span-1 md:row-span-2" },
  { src: dessert, alt: "Postres", span: "md:col-span-1 md:row-span-1" },
  { src: restaurantInterior, alt: "Detalles", span: "md:col-span-1 md:row-span-1" }, // Reusing for demo layout
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase block mb-2">Galería</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">Un Vistazo a la Experiencia</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[120vh] md:h-[600px]">
          {images.map((img, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div 
                  className={`relative overflow-hidden rounded-lg cursor-pointer group ${img.span} h-full`}
                  onClick={() => setSelectedImage(img.src)}
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-opacity transform scale-50 group-hover:scale-100 duration-300" />
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl w-full bg-transparent border-none shadow-none p-0 flex items-center justify-center">
                <div className="relative w-full max-h-[90vh]">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-contain rounded-lg" />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
