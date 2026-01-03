import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";

import barInterior from "@assets/Screenshot_20260102-220527_(1)_1767407875299.jpg";
import chickenBaskets from "@assets/Screenshot_20260102-220537_(1)_1767407956313.jpg";
import fishChips from "@assets/Screenshot_20260102-220539_(2)_1767407956357.jpg";
import fishChips2 from "@assets/Screenshot_20260102-220539_(1)_1767407956438.jpg";
import wallDecor from "@assets/Screenshot_20260102-220552_(1)_1767407956603.jpg";
import wallDecor2 from "@assets/Screenshot_20260102-220555_(1)_1767407956698.jpg";
import exteriorSign from "@assets/Screenshot_20260102-220602_(1)_1767407956740.jpg";

const images = [
  { src: barInterior, alt: "Bar Area", span: "md:col-span-2 md:row-span-2" },
  { src: chickenBaskets, alt: "Chicken Baskets", span: "md:col-span-1 md:row-span-1" },
  { src: fishChips, alt: "Fish and Chips", span: "md:col-span-1 md:row-span-1" },
  { src: wallDecor, alt: "Rustic Wall Decor", span: "md:col-span-1 md:row-span-1" },
  { src: wallDecor2, alt: "Interior Details", span: "md:col-span-1 md:row-span-1" },
  { src: exteriorSign, alt: "The Pour House Sign", span: "md:col-span-2 md:row-span-1" },
  { src: fishChips2, alt: "Fried Fish Plate", span: "md:col-span-1 md:row-span-1" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase block mb-2">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">A Glimpse into the Experience</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div 
                  className={`relative overflow-hidden rounded-lg cursor-pointer group ${img.span}`}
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
