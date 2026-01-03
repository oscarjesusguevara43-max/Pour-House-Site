import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Leaf, Flame, WheatOff } from "lucide-react";
import { motion } from "framer-motion";
import cocktailImage from "@assets/stock_images/gourmet_cocktail_dri_e771643b.jpg";
import dessertImage from "@assets/stock_images/delicious_chocolate__2902ce6b.jpg";

// Menu Data
const menuItems = {
  entradas: [
    { name: "Carpaccio de Res", desc: "Finas láminas de res, arúgula, parmesano y aceite de trufa", price: 18, icons: ["gf"] },
    { name: "Calamares Crujientes", desc: "Acompañados de salsa tártara de la casa y limón asado", price: 16, icons: [] },
    { name: "Bruschetta Clásica", desc: "Tomate heirloom, albahaca fresca, ajo y reducción de balsámico", price: 14, icons: ["veg"] },
    { name: "Sopa de Cebolla", desc: "Gratinada con queso Gruyère y crostini de masa madre", price: 12, icons: [] },
  ],
  fuertes: [
    { name: "Filet Mignon Signature", desc: "8oz, reducción de vino tinto, puré de papa trufado", price: 42, icons: ["gf"] },
    { name: "Salmón al Cedro", desc: "Glaseado con miel y mostaza, espárragos a la parrilla", price: 34, icons: ["gf"] },
    { name: "Risotto de Hongos", desc: "Mix de hongos silvestres, parmesano Reggiano y aceite de hierbas", price: 28, icons: ["veg"] },
    { name: "Pollo Orgánico Asado", desc: "Marinado en hierbas finas, papas rostizadas y vegetales de estación", price: 26, icons: [] },
  ],
  postres: [
    { name: "Volcán de Chocolate", desc: "Centro líquido caliente, helado de vainilla de Madagascar", price: 14, icons: ["veg"] },
    { name: "Cheesecake de Frutos Rojos", desc: "Base de galleta artesanal, compota de fresas y frambuesas", price: 12, icons: ["veg"] },
    { name: "Crème Brûlée", desc: "Vainilla clásica con costra de azúcar caramelizada", price: 10, icons: ["gf", "veg"] },
  ],
  bebidas: [
    { name: "Old Fashioned de la Casa", desc: "Bourbon premium, bitter de naranja, azúcar morena", price: 16, icons: [] },
    { name: "Margarita de Jalapeño", desc: "Tequila reposado, limón fresco, jarabe de agave, rodaja de jalapeño", price: 14, icons: ["spicy"] },
    { name: "Selección de Vinos", desc: "Pregunte por nuestra carta de vinos internacional", price: "Varios", icons: [] },
  ]
};

const IconKey = ({ type }: { type: string }) => {
  if (type === "veg") return <span title="Vegetariano"><Leaf size={16} className="text-green-600 inline ml-2" /></span>;
  if (type === "spicy") return <span title="Picante"><Flame size={16} className="text-red-500 inline ml-2" /></span>;
  if (type === "gf") return <span title="Sin Gluten"><WheatOff size={16} className="text-amber-600 inline ml-2" /></span>;
  return null;
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState("fuertes");

  return (
    <section id="menu" className="py-20 bg-[#F9F5F0]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase block mb-2">Nuestro Menú</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">Experiencias al Paladar</h2>
        </div>

        <Tabs defaultValue="fuertes" className="w-full max-w-4xl mx-auto" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-white p-1 rounded-xl shadow-sm mb-12 h-auto">
            {Object.keys(menuItems).map((key) => (
              <TabsTrigger 
                key={key} 
                value={key}
                className="capitalize py-3 data-[state=active]:bg-primary data-[state=active]:text-white font-serif text-lg rounded-lg transition-all"
              >
                {key}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(menuItems).map(([category, items]) => (
            <TabsContent key={category} value={category} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                {items.map((item, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row justify-between items-baseline border-b border-primary/10 pb-4 hover:bg-white/50 p-4 rounded-lg transition-colors group">
                    <div className="flex-1">
                      <h3 className="text-xl font-serif font-bold text-primary mb-1 group-hover:text-secondary transition-colors">
                        {item.name}
                        {item.icons.map(icon => <IconKey key={icon} type={icon} />)}
                      </h3>
                      <p className="text-gray-600 font-light">{item.desc}</p>
                    </div>
                    <div className="mt-2 md:mt-0 md:ml-8 font-serif font-bold text-xl text-primary">
                      {typeof item.price === 'number' ? `$${item.price}` : item.price}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-12">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white gap-2">
            <Download size={18} />
            Descargar Menú Completo (PDF)
          </Button>
        </div>

        {/* Chef's Favorites Highlight */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="overflow-hidden border-none shadow-lg group cursor-pointer">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={cocktailImage} 
                alt="Signature Cocktail" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="bg-secondary text-black text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Bebida Destacada</span>
                <h3 className="text-2xl font-serif">Old Fashioned Ahumado</h3>
              </div>
            </div>
          </Card>
          <Card className="overflow-hidden border-none shadow-lg group cursor-pointer">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={dessertImage} 
                alt="Signature Dessert" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Postre del Mes</span>
                <h3 className="text-2xl font-serif">Volcán de Chocolate</h3>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
