import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Workshop", href: "#workshop" },
    { name: "Craft", href: "#craft" },
    { name: "Principles", href: "#principles" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        isScrolled ? "bg-background/95 backdrop-blur-md py-6 border-b border-primary/25" : "bg-transparent py-8 border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 relative group" aria-label="Kintaku Home">
          {/* Handcrafted SVG Logo */}
          <svg width="180" height="24" viewBox="0 0 180 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-foreground transition-colors duration-500 group-hover:text-primary">
            {/* KINTAKU Wordmark - Using Cormorant Garamond */}
            <text x="0" y="18" fill="currentColor" fontFamily="Cormorant Garamond, serif" fontSize="20" letterSpacing="0.2em" fontWeight="400">
              KIN<tspan fill="hsl(var(--primary))">T</tspan>AKU
            </text>
            {/* Geometric Accent between N and T */}
            <rect x="53" y="11" width="3" height="3" transform="rotate(45 53 11)" fill="hsl(var(--primary))" />
            {/* Delicate underline under KIN */}
            <line x1="0" y1="23" x2="48" y2="23" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            {/* Kanji accent */}
            <text x="145" y="18" fill="currentColor" fontFamily="DM Sans, sans-serif" fontSize="11" opacity="0.4" letterSpacing="0.1em">
              金匠
            </text>
          </svg>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] text-foreground/70 hover:text-primary transition-colors relative group py-2 font-medium"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary/50 transition-all duration-500 ease-out group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground/80 hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-background z-50 flex flex-col px-6 py-8"
          >
            <div className="flex justify-between items-center mb-24">
              <svg width="180" height="24" viewBox="0 0 180 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-foreground">
                <text x="0" y="18" fill="currentColor" fontFamily="Cormorant Garamond, serif" fontSize="20" letterSpacing="0.2em" fontWeight="400">
                  KIN<tspan fill="hsl(var(--primary))">T</tspan>AKU
                </text>
                <rect x="53" y="11" width="3" height="3" transform="rotate(45 53 11)" fill="hsl(var(--primary))" />
                <line x1="0" y1="23" x2="48" y2="23" stroke="hsl(var(--primary))" strokeWidth="0.5" />
                <text x="145" y="18" fill="currentColor" fontFamily="DM Sans, sans-serif" fontSize="11" opacity="0.4" letterSpacing="0.1em">
                  金匠
                </text>
              </svg>
              <button
                className="text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-6 h-6 stroke-[1]" />
              </button>
            </div>
            <nav className="flex flex-col gap-10 items-start px-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-4xl text-foreground hover:text-primary transition-colors font-light tracking-wide"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-auto px-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground pb-8 border-t border-primary/20 pt-8"
            >
              The Atelier
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
