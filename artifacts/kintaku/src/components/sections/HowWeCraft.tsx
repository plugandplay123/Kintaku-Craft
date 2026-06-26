import { motion } from "framer-motion";

export function HowWeCraft() {
  const steps = [
    {
      num: "01",
      title: "Discover",
      text: "We strip away the noise. We find the absolute core of the problem before a single line of code is considered."
    },
    {
      num: "02",
      title: "Design",
      text: "Form follows essence. We design for clarity, longevity, and quiet confidence. No decorative excess."
    },
    {
      num: "03",
      title: "Build",
      text: "We craft robust, resilient systems. Code written with care, meant to be read, maintained, and admired."
    },
    {
      num: "04",
      title: "Refine",
      text: "The final ten percent takes fifty percent of the time. We polish the details until the seams disappear."
    }
  ];

  return (
    <section id="craft" className="py-32 md:py-48 px-6 bg-card border-y border-primary/25">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-4">
            <span className="w-8 h-[1px] bg-primary/40" />
            How We Craft
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 lg:gap-12 relative">
          <div className="hidden md:block absolute top-0 bottom-0 left-1/4 w-[1px] bg-primary/10" />
          <div className="hidden md:block absolute top-0 bottom-0 left-2/4 w-[1px] bg-primary/10" />
          <div className="hidden md:block absolute top-0 bottom-0 left-3/4 w-[1px] bg-primary/10" />

          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col md:pr-4"
            >
              <div className="font-serif text-5xl md:text-6xl font-light text-primary/40 mb-8">
                {step.num}
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-4">
                {step.title}
              </h3>
              <p className="text-muted-foreground font-light text-sm">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
