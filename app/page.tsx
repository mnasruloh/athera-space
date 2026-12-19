import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { BestSeller } from "@/components/sections/BestSeller";
import { About } from "@/components/sections/About";
import { Atmosphere } from "@/components/sections/Atmosphere";
import { MenuTeaser } from "@/components/sections/MenuTeaser";
import { Reviews } from "@/components/sections/Reviews";
import { Reservation } from "@/components/sections/Reservation";
import { Location } from "@/components/sections/Location";
import { Feedback } from "@/components/sections/Feedback";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="konten">
        <Hero />
        <BestSeller />
        <About />
        <Atmosphere />
        <MenuTeaser />
        <Reviews />
        <Reservation />
        <Location />
        <Feedback />
      </main>
      <Footer />
    </>
  );
}
