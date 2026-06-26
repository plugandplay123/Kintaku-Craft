import { motion } from "framer-motion";

export function Philosophy() {
  return (
    <section id="philosophy" className="py-32 md:py-48 px-6">
      <div className="max-w-[1000px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-6 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-primary">01</span>
            <div className="h-[1px] w-12 bg-primary/40"></div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Philosophy</h2>
          </div>

          <blockquote className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.3] text-foreground">
            We believe in craft over speed. Precision over feature count. Software that respects the person using it.
          </blockquote>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 text-muted-foreground font-light leading-relaxed">
            <p>
              In an era of disposable digital goods and automated generation, we choose the slow path. Every interface, every interaction, and every line of architecture is considered with the same care a master woodworker gives to joinery. 
            </p>
            <p>
              We do not build templates. We do not chase the ephemeral. We construct tools that become an extension of your intent—quiet, confident, and enduring.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
