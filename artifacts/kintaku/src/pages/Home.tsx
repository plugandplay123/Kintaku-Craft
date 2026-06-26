import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Workshop } from "@/components/sections/Workshop";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Workshop />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
