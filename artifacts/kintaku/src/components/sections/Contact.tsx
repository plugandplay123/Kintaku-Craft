import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 px-6">
      <div className="max-w-[800px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-6 mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-primary">05</span>
            <div className="h-[1px] w-12 bg-primary/40"></div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Inquiries</h2>
          </div>

          <h3 className="font-serif text-5xl mb-16">Start a conversation.</h3>

          <form className="max-w-[500px] mx-auto space-y-8 text-left" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-widest text-muted-foreground mb-4">Email Address</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-transparent border-b border-border/60 pb-4 text-foreground focus:outline-none focus:border-primary transition-colors font-light"
                placeholder="hello@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-widest text-muted-foreground mb-4 mt-12">Message</label>
              <textarea 
                id="message" 
                rows={4}
                className="w-full bg-transparent border-b border-border/60 pb-4 text-foreground focus:outline-none focus:border-primary transition-colors font-light resize-none"
                placeholder="Tell us about what you're building..."
              />
            </div>

            <div className="pt-8 text-center">
              <button 
                type="submit"
                className="px-12 py-4 bg-primary text-primary-foreground text-xs uppercase tracking-[0.2em] hover:bg-primary/90 transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
