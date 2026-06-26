import { motion } from "framer-motion";

export function Manifesto() {
  const lines = [
    "We do not chase trends.",
    "We do not ship fast and apologize later.",
    "We take our time. We get it right.",
    "Every product we build is signed work."
  ];

  return (
    <section className="py-48 px-6 bg-card text-center relative">
      <div className="absolute top-0 left-0 w-full border-t border-primary/25" />
      
      <div className="max-w-[800px] mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.3 }}
        >
          {lines.map((line, index) => (
            <motion.p
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl md:text-5xl text-foreground mb-8 last:mb-0 leading-[1.3]"
            >
              {line}
            </motion.p>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full border-t border-primary/25" />
    </section>
  );
}
