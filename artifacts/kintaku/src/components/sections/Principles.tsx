import { motion } from "framer-motion";

export function Principles() {
  const principles = [
    {
      title: "Craft before speed",
      desc: "We do not believe in moving fast and breaking things. We believe in moving deliberately and building things that last."
    },
    {
      title: "Less, but better",
      desc: "Every feature, every shadow, every line of code must justify its existence. Omission is a design choice."
    },
    {
      title: "Signed work",
      desc: "We view software as a craft. We put our name on it. It must meet a standard we are personally proud of."
    },
    {
      title: "Built to last",
      desc: "Trends fade. Good design and solid engineering endure. We build for the next decade, not the next quarter."
    },
    {
      title: "The detail is the design",
      desc: "The macro is just a collection of micros. The perfection of the smallest interaction defines the quality of the whole."
    }
  ];

  return (
    <section id="principles" className="py-32 md:py-48 px-6 bg-card border-y border-primary/25">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-24 lg:gap-32">
        
        <div className="lg:w-1/3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-4 mb-16">
              <span className="w-8 h-[1px] bg-primary/40" />
              Principles
            </div>
            
            <h2 className="font-serif italic text-4xl leading-tight text-foreground mb-12">
              Kin means gold. <br/>
              Takumi means craftsman. <br/>
              We are Kintaku.
            </h2>
            <div className="w-12 h-[1px] bg-primary/40" />
          </motion.div>
        </div>

        <div className="lg:w-2/3">
          <div className="space-y-0">
            {principles.map((p, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative pl-8 py-10 border-b border-primary/10 last:border-b-0 hover:bg-background/30 transition-colors duration-500"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-primary/10">
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-primary scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-500 ease-out" />
                </div>
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
                  <div className="text-[10px] font-mono text-primary/60 w-8">0{index + 1}</div>
                  <div>
                    <h3 className="font-serif text-2xl text-foreground mb-3">{p.title}</h3>
                    <p className="text-muted-foreground font-light text-sm max-w-lg">{p.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
