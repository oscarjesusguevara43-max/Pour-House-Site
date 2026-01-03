import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Award, Clock, Users } from "lucide-react";
import chefImage from "@assets/generated_images/professional_executive_chef_portrait.png";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-secondary font-medium tracking-widest uppercase mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8">
              Culinary tradition with a modern touch
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                The Pour House was born from the desire to create a sanctuary where high gastronomy intertwines with Southern warmth. Since our opening in Crossville, Tennessee, we have dedicated ourselves to transforming the local culinary experience into something intimate, memorable, and deeply human.
              </p>
              <p>
                Every dish we serve tells a story: that of our fresh, local ingredients, grown in Tennessee lands, and that of our culinary roots, which combine classic techniques with a contemporary vision. The result is a symphony of flavors that awakens the senses and honors tradition with creativity.
              </p>
              <p>
                Here, one doesn't just come to eat. One comes to feel, to share, to celebrate.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-12">
              <div className="text-center p-4 bg-white shadow-sm rounded-lg border border-primary/5">
                <Clock className="mx-auto text-secondary mb-2 h-8 w-8" />
                <div className="text-3xl font-serif font-bold text-primary">15+</div>
                <div className="text-sm text-gray-500">Years Exp.</div>
              </div>
              <div className="text-center p-4 bg-white shadow-sm rounded-lg border border-primary/5">
                <Award className="mx-auto text-secondary mb-2 h-8 w-8" />
                <div className="text-3xl font-serif font-bold text-primary">12</div>
                <div className="text-sm text-gray-500">Awards</div>
              </div>
              <div className="text-center p-4 bg-white shadow-sm rounded-lg border border-primary/5">
                <Users className="mx-auto text-secondary mb-2 h-8 w-8" />
                <div className="text-3xl font-serif font-bold text-primary">5k+</div>
                <div className="text-sm text-gray-500">Happy Guests</div>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={chefImage} 
                alt="Restaurant Interior" 
                className="w-full h-auto object-cover aspect-[4/5]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8 pt-24 text-white">
                <h3 className="text-2xl font-serif">The Pour House</h3>
                <p className="text-secondary">Crossville, TN</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-0" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
