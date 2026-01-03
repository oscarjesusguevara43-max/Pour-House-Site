import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@assets/Screenshot_20260102-222616_(1)_1767407351722.jpg";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Our Story", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Location", href: "#location" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-primary/95 backdrop-blur-sm py-2 shadow-lg"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a 
          href="#hero" 
          onClick={(e) => scrollToSection(e, "#hero")}
          className="flex items-center gap-2"
        >
          <img src={logo} alt="The Pour House Logo" className="h-10 w-auto rounded-md" />
          <span className="text-xl md:text-2xl font-serif font-bold text-background hidden sm:block">
            The Pour House
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-background/90 hover:text-secondary transition-colors text-sm uppercase tracking-wider font-medium"
            >
              {link.name}
            </a>
          ))}
          <Button 
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-transform hover:scale-105"
            onClick={(e) => {
              const el = document.querySelector("#reservations");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Book a Table
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-background"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-primary shadow-xl border-t border-white/10 p-4 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-background/90 hover:text-secondary py-2 text-center text-lg font-serif"
            >
              {link.name}
            </a>
          ))}
          <Button 
            className="w-full bg-secondary text-secondary-foreground"
            onClick={(e) => {
              const el = document.querySelector("#reservations");
              el?.scrollIntoView({ behavior: "smooth" });
              setIsMobileMenuOpen(false);
            }}
          >
            Book a Table
          </Button>
          <Button 
            variant="outline" 
            className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
            asChild
          >
            <a href="tel:+18678998848">
              <Phone className="mr-2 h-4 w-4" />
              Call
            </a>
          </Button>
        </div>
      )}
    </nav>
  );
}
