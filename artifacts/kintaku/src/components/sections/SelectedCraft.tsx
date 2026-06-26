import { motion } from "framer-motion";

export function SelectedCraft() {
  const crafts = [
    {
      quote: "How do we make the complex logistics of event planning feel as effortless as attending the event itself?",
      project: "EventFlow",
      align: "left"
    },
    {
      quote: "The interface must disappear. The software should step out of the way of the care it organizes.",
      project: "HomeCare Pro",
      align: "right"
    },
    {
      quote: "It required the ruggedness of a physical tool, translated into a digital medium.",
      project: "MotorFlow",
      align: "left"
    }
  ];

  return (
    <section className="py-32 md:py-48 px-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-32"
        >
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-4">
            <span className="w-8 h-[1px] bg-primary/40" />
            Selected Craft
          </div>
        </motion.div>

        <div className="space-y-48">
          {crafts.map((craft, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col ${craft.align === 'right' ? 'md:items-end md:text-right' : 'md:items-start'}`}
            >
              <h3 className="font-serif italic text-[clamp(2rem,4vw,3.5rem)] text-foreground max-w-3xl mb-12 leading-tight">
                "{craft.quote}"
              </h3>
              
              <div className={`flex flex-col gap-4 ${craft.align === 'right' ? 'md:items-end' : 'md:items-start'}`}>
                <div className="text-sm font-serif text-muted-foreground">— {craft.project}</div>
                <a href="#" className="group inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-primary transition-colors">
                  Read more
                  <span className="h-[1px] w-8 bg-primary/40 group-hover:w-16 transition-all duration-500 ease-out" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
