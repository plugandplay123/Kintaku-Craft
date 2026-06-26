export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border/30 bg-background text-muted-foreground">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-xl tracking-widest text-foreground">
          KINTAKU <span className="text-sm ml-2 text-primary opacity-60">金匠</span>
        </div>
        
        <div className="text-xs font-light tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Kintaku Studio. All rights reserved.
        </div>
        
        <div className="flex gap-6 text-xs font-light tracking-widest uppercase">
          <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
