import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 px-6 border-t border-primary/25 relative">
      <div className="max-w-[800px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-foreground mb-12">
            Start a conversation.
          </h2>
          <p className="text-muted-foreground font-light mb-24 max-w-xl mx-auto">
            We take on a small number of projects each year. If you are building something that deserves care, we would like to hear from you.
          </p>

          <form className="max-w-[500px] mx-auto text-left space-y-16" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <input 
                type="text" 
                id="name" 
                className="peer w-full bg-transparent border-b border-primary/20 py-2 text-foreground font-light placeholder-transparent focus:outline-none focus:border-primary transition-colors"
                placeholder="Name"
              />
              <label 
                htmlFor="name" 
                className="absolute left-0 -top-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground/50 peer-placeholder-shown:top-2 peer-focus:-top-6 peer-focus:text-[10px] peer-focus:text-primary transition-all duration-300"
              >
                Name
              </label>
            </div>
            
            <div className="relative">
              <input 
                type="email" 
                id="email" 
                className="peer w-full bg-transparent border-b border-primary/20 py-2 text-foreground font-light placeholder-transparent focus:outline-none focus:border-primary transition-colors"
                placeholder="Email"
              />
              <label 
                htmlFor="email" 
                className="absolute left-0 -top-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground/50 peer-placeholder-shown:top-2 peer-focus:-top-6 peer-focus:text-[10px] peer-focus:text-primary transition-all duration-300"
              >
                Email Address
              </label>
            </div>
            
            <div className="relative pt-4">
              <textarea 
                id="message" 
                rows={1}
                className="peer w-full bg-transparent border-b border-primary/20 py-2 text-foreground font-light placeholder-transparent focus:outline-none focus:border-primary transition-colors resize-none min-h-[100px]"
                placeholder="Tell us about your project"
              />
              <label 
                htmlFor="message" 
                className="absolute left-0 -top-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground/50 peer-placeholder-shown:top-6 peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-primary transition-all duration-300"
              >
                Tell us about your project
              </label>
            </div>

            <div className="pt-8 text-center">
              <button 
                type="submit"
                className="px-12 py-4 border border-primary/30 text-primary text-[10px] uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground transition-all duration-500"
              >
                Send a note
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
