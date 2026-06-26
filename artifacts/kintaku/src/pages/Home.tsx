import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Workshop } from "@/components/sections/Workshop";
import { HowWeCraft } from "@/components/sections/HowWeCraft";
import { SelectedCraft } from "@/components/sections/SelectedCraft";
import { Principles } from "@/components/sections/Principles";
import { Notes } from "@/components/sections/Notes";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Workshop />
        <HowWeCraft />
        <SelectedCraft />
        <Principles />
        <Notes />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
