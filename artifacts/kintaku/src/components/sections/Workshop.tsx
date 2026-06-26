import { motion } from "framer-motion";

const products = [
  {
    name: "EventFlow",
    category: "Event Management Platform",
    description: "Orchestrating complex events with silent efficiency behind the scenes.",
    link: "#"
  },
  {
    name: "HomeCare Pro",
    category: "Service Organization",
    description: "Putting human connection first, letting the software disappear into the background.",
    link: "#"
  },
  {
    name: "MotorFlow",
    category: "Automotive Management",
    description: "Industrial reliability tracking every vehicle and service detail meticulously.",
    link: "#"
  },
  {
    name: "Coming Soon",
    category: "In the Workshop",
    description: "The next Kintaku product is currently being refined and polished.",
    pending: true
  }
];

export function Workshop() {
  return (
    <section id="workshop" className="py-32 md:py-48 px-6">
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
            The Workshop
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={`relative pt-8 border-t border-primary/20 hover:border-primary/60 transition-colors duration-700 ${product.pending ? 'opacity-60 border-dashed' : ''}`}
            >
              <div className="absolute top-4 right-0 text-[10rem] font-serif font-light text-primary/[0.03] select-none pointer-events-none leading-none -z-10">
                0{index + 1}
              </div>
              
              <div className="mb-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                {product.category}
              </div>
              
              <h3 className={`font-serif text-3xl md:text-4xl text-foreground mb-6 ${product.pending ? 'italic' : ''}`}>
                {product.name}
              </h3>
              
              <p className="text-muted-foreground font-light mb-10 max-w-sm">
                {product.description}
              </p>

              {!product.pending && (
                <a href={product.link} className="inline-flex items-center text-xs font-medium uppercase tracking-[0.15em] text-foreground/70 group">
                  View
                  <span className="ml-2 opacity-50 group-hover:opacity-100 transition-opacity">→</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary/40 group-hover:w-full transition-all duration-500 ease-out" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
