import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 rounded-2xl overflow-hidden shadow-xl bg-white">
          
          {/* Map */}
          <div className="h-[400px] lg:h-full w-full bg-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.332306354656!2d-85.02943268484196!3d35.95267078013184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8867b9da5c0a8e1b%3A0x1234567890abcdef!2s42%20North%20St%2C%20Crossville%2C%20TN%2038555%2C%20USA!5e0!3m2!1sen!2sus!4v1625687456321!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Google Maps Location"
            ></iframe>
          </div>

          {/* Contact Info */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="text-secondary font-medium tracking-widest uppercase mb-2 block">Visítanos</span>
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-8">Ubicación y Contacto</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-primary/5 p-3 h-fit rounded-lg">
                  <MapPin className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-primary mb-1">Dirección</h4>
                  <p className="text-gray-600">42 North St, Crossville, TN 38555, Estados Unidos</p>
                  <p className="text-sm text-gray-500 mt-2 italic">Estacionamiento privado disponible al costado del edificio.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/5 p-3 h-fit rounded-lg">
                  <Clock className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-primary mb-1">Horarios</h4>
                  <div className="text-gray-600 grid grid-cols-2 gap-x-8">
                    <span>Mar - Jue:</span> <span>17:00 - 22:00</span>
                    <span>Vie - Sáb:</span> <span>17:00 - 23:00</span>
                    <span>Dom:</span> <span>12:00 - 21:00</span>
                    <span>Lun:</span> <span>Cerrado</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/5 p-3 h-fit rounded-lg">
                  <Phone className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-primary mb-1">Teléfono</h4>
                  <a href="tel:+18678998848" className="text-gray-600 hover:text-secondary transition-colors block">
                    +1 867-899-8848
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/5 p-3 h-fit rounded-lg">
                  <Mail className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-primary mb-1">Email</h4>
                  <a href="mailto:TimHortons@mail.com" className="text-gray-600 hover:text-secondary transition-colors block">
                    TimHortons@mail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
