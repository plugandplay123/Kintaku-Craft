import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center px-6 pt-20">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 64 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-[1px] bg-primary mb-12"
        />
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1] tracking-tight max-w-[1000px]"
        >
          The art of digital<br />
          <span className="italic text-primary/90">craftsmanship.</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 text-sm md:text-base font-light tracking-[0.15em] uppercase text-muted-foreground max-w-lg"
        >
          Software built deliberately, to outlast trends.
        </motion.p>
      </div>
    </section>
  );
}
