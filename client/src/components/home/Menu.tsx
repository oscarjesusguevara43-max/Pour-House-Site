import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Leaf, Flame, WheatOff } from "lucide-react";
import { motion } from "framer-motion";

import friedPickles from "@assets/Screenshot_20260102-220522_(1)_1767407955933.jpg";
import chickenWrap from "@assets/Screenshot_20260102-220528_(1)_1767407956212.jpg";
import sliders from "@assets/Screenshot_20260102-220533_(1)_1767407956398.jpg";
import chickenTenders from "@assets/Screenshot_20260102-220541_(1)_1767407956473.jpg";
import sushiRoll from "@assets/Screenshot_20260102-220520_(1)_1767407956826.jpg";
import shrimpGrits from "@assets/Screenshot_20260102-220546_(1)_1767407956516.jpg";
import steakBowl from "@assets/Screenshot_20260102-220548_(1)_1767407956558.jpg";
import stewBowl from "@assets/Screenshot_20260102-220554_(1)_1767407956652.jpg";

const menuItems = {
  appetizers: [
    { name: "Crispy Fried Pickles", desc: "Hand-breaded pickle spears served with house ranch", price: 12, icons: ["veg"], img: friedPickles },
    { name: "Signature Sliders", desc: "Three mini burgers with cheese, pickles and secret sauce", price: 16, icons: [], img: sliders },
    { name: "Tuna Sushi Roll", desc: "Fresh tuna, avocado, and spicy mayo topping", price: 18, icons: ["gf"], img: sushiRoll },
  ],
  mains: [
    { name: "Chicken Garden Wrap", desc: "Fresh greens, tomatoes, and grilled chicken with sweet potato fries", price: 22, icons: [], img: chickenWrap },
    { name: "Southern Chicken Tenders", desc: "Golden fried tenders with honey mustard and fries", price: 19, icons: [], img: chickenTenders },
    { name: "Shrimp & Grits", desc: "Creamy grits with savory shrimp and Cajun gravy", price: 26, icons: ["gf"], img: shrimpGrits },
    { name: "Steak & Egg Power Bowl", desc: "Grilled steak, fried egg, and fresh seasonal vegetables", price: 28, icons: ["gf"], img: steakBowl },
    { name: "House Special Stew", desc: "Hearty slow-cooked meat and vegetable stew", price: 24, icons: [], img: stewBowl },
  ],
  desserts: [
    { name: "Chocolate Volcano", desc: "Hot liquid center, Madagascar vanilla ice cream", price: 14, icons: ["veg"] },
    { name: "Mixed Berry Cheesecake", desc: "Artisanal cookie base, strawberry and raspberry compote", price: 12, icons: ["veg"] },
  ],
  drinks: [
    { name: "House Old Fashioned", desc: "Premium bourbon, orange bitter, brown sugar", price: 16, icons: [] },
    { name: "Craft Beer Selection", desc: "Rotating local Tennessee brews", price: "Various", icons: [] },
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

        <Tabs defaultValue="mains" className="w-full max-w-5xl mx-auto" onValueChange={setActiveTab}>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {items.map((item, idx) => (
                  <div key={idx} className="flex flex-col border-b border-primary/10 pb-6 hover:bg-white/50 p-4 rounded-lg transition-colors group">
                    {item.img && (
                      <div className="mb-4 h-48 overflow-hidden rounded-lg">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                      </div>
                    )}
                    <div className="flex justify-between items-baseline">
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-primary mb-1 group-hover:text-secondary transition-colors">
                          {item.name}
                          {item.icons.map(icon => <IconKey key={icon} type={icon} />)}
                        </h3>
                        <p className="text-gray-600 font-light text-sm">{item.desc}</p>
                      </div>
                      <div className="ml-4 font-serif font-bold text-xl text-primary">
                        {typeof item.price === 'number' ? `$${item.price}` : item.price}
                      </div>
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
      </div>
    </section>
  );
}
