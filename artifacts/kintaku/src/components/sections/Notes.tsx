import { motion } from "framer-motion";

export function Notes() {
  const notes = [
    {
      title: "On the virtue of slowness",
      date: "October 12, 2024",
      excerpt: "Why we refuse to compromise our timeline for artificial deadlines. Quality requires breathing room."
    },
    {
      title: "Why we rewrote it twice",
      date: "September 04, 2024",
      excerpt: "The first draft is for understanding the problem. The second is for solving it. The third is art."
    },
    {
      title: "The invisible detail",
      date: "August 21, 2024",
      excerpt: "Users may never consciously notice a 50ms animation curve, but they will feel its absence."
    }
  ];

  return (
    <section className="py-32 md:py-48 px-6 bg-card">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24 flex justify-between items-end"
        >
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-4">
            <span className="w-8 h-[1px] bg-primary/40" />
            Notes from the Workshop
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {notes.map((note, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
            >
              <div className="text-[10px] uppercase tracking-widest text-primary/60 mb-4">{note.date}</div>
              <h3 className="font-serif text-2xl text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                {note.title}
              </h3>
              <p className="text-muted-foreground font-light text-sm mb-8 line-clamp-2">
                {note.excerpt}
              </p>
              <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/70 flex items-center gap-2">
                Read
                <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
