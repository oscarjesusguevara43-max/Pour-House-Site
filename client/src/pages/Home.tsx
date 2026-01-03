import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Menu from "@/components/home/Menu";
import Gallery from "@/components/home/Gallery";
import Reservations from "@/components/home/Reservations";
import Reviews from "@/components/home/Reviews";
import Location from "@/components/home/Location";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-secondary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reservations />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
