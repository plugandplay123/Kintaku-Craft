import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-32 md:py-48 px-6 bg-foreground text-background">
      <div className="max-w-[1000px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-6 mb-16">
            <div className="h-[1px] w-12 bg-primary/40"></div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-primary">Our Story</h2>
            <div className="h-[1px] w-12 bg-primary/40"></div>
          </div>

          <p className="font-serif text-3xl md:text-5xl leading-[1.4] mb-16">
            Founded on the belief that software deserves the same care as a hand-crafted object.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 font-serif text-2xl italic text-primary/80">
            <div>
              <span className="block text-4xl mb-2 not-italic text-background">Kin</span>
              means gold
            </div>
            <div className="hidden md:block w-[1px] h-16 bg-primary/20"></div>
            <div>
              <span className="block text-4xl mb-2 not-italic text-background">Takumi</span>
              means craftsman
            </div>
          </div>

          <div className="mt-24 text-sm font-light tracking-[0.2em] uppercase text-muted-foreground/60">
            We are Kintaku.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
