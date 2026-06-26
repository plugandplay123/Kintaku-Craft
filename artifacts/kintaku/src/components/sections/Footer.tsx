export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-primary/20 bg-background text-muted-foreground">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-lg tracking-widest text-foreground flex items-center gap-3">
          KINTAKU <span className="text-[10px] font-sans text-primary opacity-50 tracking-normal">金匠</span>
        </div>
        
        <div className="text-[9px] font-light tracking-[0.2em] uppercase">
          &copy; {new Date().getFullYear()} Kintaku Studio.
        </div>
        
        <div className="flex gap-8 text-[9px] font-light tracking-[0.2em] uppercase">
          <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="hover:text-primary transition-colors">Read.cv</a>
          <a href="#" className="hover:text-primary transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
