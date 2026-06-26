import { motion } from "framer-motion";

export function Hero() {
  const lineVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-6 md:px-16 pt-20">
      <div className="max-w-[1200px] mx-auto w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15, delayChildren: 0.3 }}
          className="max-w-4xl"
        >
          <motion.h1 
            variants={lineVariants}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3rem,8vw,7rem)] font-serif font-light text-foreground tracking-tight"
          >
            We build
          </motion.h1>
          <motion.h1 
            variants={lineVariants}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3rem,8vw,7rem)] font-serif italic text-primary tracking-tight"
          >
            software that lasts.
          </motion.h1>
          
          <motion.div 
            variants={lineVariants}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 text-sm md:text-base font-light text-muted-foreground tracking-wide max-w-lg"
          >
            A digital atelier. Precision over speed. Craft over output.
          </motion.div>

          <motion.div
            variants={lineVariants}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16"
          >
            <a 
              href="#workshop" 
              className="group inline-flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-foreground hover:text-primary transition-colors"
            >
              See our work
              <span className="h-[1px] w-8 bg-primary/50 group-hover:w-16 transition-all duration-500 ease-out" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 80 }}
        transition={{ duration: 1.5, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-primary/30"
      />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-12 left-6 md:left-16 origin-left -rotate-90 text-[9px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        Scroll
      </motion.div>
    </section>
  );
}
