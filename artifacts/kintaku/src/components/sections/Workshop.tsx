import { motion } from "framer-motion";

const products = [
  {
    name: "EventFlow",
    tagline: "Events orchestrated with precision.",
    description: "A comprehensive event management platform designed for silent efficiency behind the scenes.",
    year: "2023"
  },
  {
    name: "HomeCare Pro",
    tagline: "Care, organized.",
    description: "Home services management that puts the human connection first, letting software disappear.",
    year: "2024"
  },
  {
    name: "MotorFlow",
    tagline: "Every vehicle, every service, tracked.",
    description: "Automotive service management built with industrial reliability.",
    year: "2024"
  },
  {
    name: "Coming Soon",
    tagline: "In the workshop.",
    description: "The next Kintaku product is currently being refined.",
    year: "—",
    pending: true
  }
];

export function Workshop() {
  return (
    <section id="workshop" className="py-32 md:py-48 px-6 bg-card/30">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-6 mb-24"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-primary">02</span>
          <div className="h-[1px] w-12 bg-primary/40"></div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">The Workshop</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group border border-border/40 p-8 md:p-12 hover:border-primary/60 transition-colors duration-500 flex flex-col justify-between h-full bg-background ${product.pending ? 'opacity-60' : ''}`}
            >
              <div>
                <div className="flex justify-between items-start mb-12">
                  <h3 className="font-serif text-3xl text-foreground">{product.name}</h3>
                  <span className="text-xs font-mono text-muted-foreground">{product.year}</span>
                </div>
                <p className="text-xl font-serif text-foreground/80 mb-6 italic">{product.tagline}</p>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">
                  {product.description}
                </p>
              </div>
              
              {!product.pending && (
                <div className="mt-12 overflow-hidden">
                  <div className="text-xs uppercase tracking-widest text-primary transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    View Case Study <span className="ml-2">→</span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
