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
  appetizers: [
    { name: "Beef Carpaccio", desc: "Thin slices of beef, arugula, parmesan and truffle oil", price: 18, icons: ["gf"] },
    { name: "Crispy Calamari", desc: "Accompanied by house tartar sauce and roasted lemon", price: 16, icons: [] },
    { name: "Classic Bruschetta", desc: "Heirloom tomato, fresh basil, garlic and balsamic reduction", price: 14, icons: ["veg"] },
    { name: "Onion Soup", desc: "Gratinated with Gruyère cheese and sourdough crostini", price: 12, icons: [] },
  ],
  mains: [
    { name: "Signature Filet Mignon", desc: "8oz, red wine reduction, truffled mashed potatoes", price: 42, icons: ["gf"] },
    { name: "Cedar Plank Salmon", desc: "Honey and mustard glazed, grilled asparagus", price: 34, icons: ["gf"] },
    { name: "Mushroom Risotto", desc: "Wild mushroom mix, Reggiano parmesan and herb oil", price: 28, icons: ["veg"] },
    { name: "Roasted Organic Chicken", desc: "Marinated in fine herbs, roasted potatoes and seasonal vegetables", price: 26, icons: [] },
  ],
  desserts: [
    { name: "Chocolate Volcano", desc: "Hot liquid center, Madagascar vanilla ice cream", price: 14, icons: ["veg"] },
    { name: "Mixed Berry Cheesecake", desc: "Artisanal cookie base, strawberry and raspberry compote", price: 12, icons: ["veg"] },
    { name: "Crème Brûlée", desc: "Classic vanilla with caramelized sugar crust", price: 10, icons: ["gf", "veg"] },
  ],
  drinks: [
    { name: "House Old Fashioned", desc: "Premium bourbon, orange bitter, brown sugar", price: 16, icons: [] },
    { name: "Jalapeño Margarita", desc: "Reposado tequila, fresh lemon, agave syrup, jalapeño slice", price: 14, icons: ["spicy"] },
    { name: "Wine Selection", desc: "Ask for our international wine list", price: "Various", icons: [] },
  ]
};

const IconKey = ({ type }: { type: string }) => {
  if (type === "veg") return <span title="Vegetarian"><Leaf size={16} className="text-green-600 inline ml-2" /></span>;
  if (type === "spicy") return <span title="Spicy"><Flame size={16} className="text-red-500 inline ml-2" /></span>;
  if (type === "gf") return <span title="Gluten Free"><WheatOff size={16} className="text-amber-600 inline ml-2" /></span>;
  return null;
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState("mains");

  return (
    <section id="menu" className="py-20 bg-[#F9F5F0]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase block mb-2">Our Menu</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">Palate Experiences</h2>
        </div>

        <Tabs defaultValue="mains" className="w-full max-w-4xl mx-auto" onValueChange={setActiveTab}>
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
            Download Full Menu (PDF)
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
                <span className="bg-secondary text-black text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Featured Drink</span>
                <h3 className="text-2xl font-serif">Smoked Old Fashioned</h3>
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
                <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Dessert of the Month</span>
                <h3 className="text-2xl font-serif">Chocolate Volcano</h3>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
