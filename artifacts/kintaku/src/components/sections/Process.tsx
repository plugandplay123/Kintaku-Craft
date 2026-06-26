import { motion } from "framer-motion";

const steps = [
  {
    num: "I",
    title: "Discover",
    desc: "Understanding the grain of the problem. We observe, listen, and map the domain before a single line of code is written."
  },
  {
    num: "II",
    title: "Design",
    desc: "Drafting the blueprints. Establishing a visual and structural language that feels inevitable and timeless."
  },
  {
    num: "III",
    title: "Build",
    desc: "The act of making. Deliberate engineering focused on performance, stability, and exacting detail."
  },
  {
    num: "IV",
    title: "Refine",
    desc: "Sanding the edges. Relentless iteration on interaction, typography, and state until the tool feels perfect in the hand."
  }
];

export function Process() {
  return (
    <section id="process" className="py-32 md:py-48 px-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row gap-12 md:gap-24"
        >
          <div className="md:w-1/3">
            <div className="flex items-center gap-6 mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-primary">03</span>
              <div className="h-[1px] w-12 bg-primary/40"></div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Process</h2>
            </div>
            <h3 className="font-serif text-4xl md:text-5xl leading-tight">How we work</h3>
            <p className="mt-8 text-muted-foreground font-light leading-relaxed">
              We approach digital product creation as a discipline of reduction. Stripping away the unnecessary until only the essential remains.
            </p>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-primary font-serif text-2xl italic mb-4">{step.num}.</div>
                <h4 className="text-lg uppercase tracking-widest mb-4">{step.title}</h4>
                <p className="text-muted-foreground font-light text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
