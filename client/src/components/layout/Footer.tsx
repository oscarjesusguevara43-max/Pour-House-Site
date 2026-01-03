import { Facebook, Instagram, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-[#2E2E2E] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <h3 className="text-3xl font-serif text-secondary">The Pour House</h3>
            <p className="text-gray-300 leading-relaxed max-w-sm">
              Sabores que cuentan historias. Una experiencia culinaria inolvidable en el corazón de Crossville, donde cada detalle importa.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-secondary hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-secondary hover:text-white transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-secondary hover:text-white transition-colors">
                <Phone size={24} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xl font-serif mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {["Inicio", "Menú", "Reservaciones", "Contacto", "Política de Privacidad"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xl font-serif mb-4">Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Recibe nuestras promociones especiales y noticias de eventos exclusivos.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="bg-white/10 border border-white/20 rounded px-4 py-2 flex-1 focus:outline-none focus:border-secondary text-white"
              />
              <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded font-medium hover:bg-secondary/90 transition-colors">
                Suscribir
              </button>
            </form>
            <div className="pt-6">
              <p className="text-sm text-gray-400 mb-2">Métodos de pago</p>
              <div className="flex gap-3 text-2xl grayscale opacity-70">
                <span>💳</span> {/* Using emoji as placeholders for payment icons as requested text */}
                <span>₿</span>
                <span>🅿️</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} The Pour House Restaurant. Todos los derechos reservados.</p>
          <p className="mt-2 md:mt-0">Diseñado por Replit Agent</p>
        </div>
      </div>
    </footer>
  );
}
