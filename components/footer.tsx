import Link from "next/link";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-xl font-semibold text-primary">
                Klaws by Keke
              </span>
              <span className="text-xs text-muted-foreground tracking-wider">
                Winter Haven, FL
              </span>
            </Link>
          </div>

          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="#services"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Services
            </Link>
            <Link
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              href="#gallery"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Gallery
            </Link>
            <Link
              href="#book"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Book
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="https://instagram.com/_klawsbykeke_"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Follow on Instagram"
            >
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Klaws by Keke. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
