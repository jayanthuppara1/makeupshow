import { Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-serif text-2xl text-foreground">Manisha Reddy</h3>
          <p className="font-sans text-sm text-muted-foreground mt-1">Indian Bridal & Makeup Artist</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://instagram.com/manishareddymua" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Instagram size={20} />
          </a>
          <a href="mailto:manishareddy@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
            <Mail size={20} />
          </a>
        </div>

        <div className="text-center md:text-right font-sans text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Manisha Reddy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
