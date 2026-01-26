"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingFlow } from "@/components/booking-flow";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingFlowOpen, setIsBookingFlowOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-2xl md:text-3xl font-semibold text-primary tracking-wide">
                Klaws by Keke
              </span>
              <span className="text-xs text-muted-foreground tracking-widest uppercase">
                Winter Haven, FL
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="#services"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Services
              </Link>
              <Link
                href="#about"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                About
              </Link>
              <Link
                href="/gallery"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/policy"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Policy
              </Link>
              <Link
                href="#contact"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Contact
              </Link>
              <Button onClick={() => setIsBookingFlowOpen(true)}>
                Book Now
              </Button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <Link
                href="#services"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="#about"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/gallery"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Gallery
              </Link>
              <Link
                href="#contact"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Button 
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsBookingFlowOpen(true);
                }}
                className="w-fit"
              >
                Book Now
              </Button>
            </nav>
          )}
        </div>
      </header>

      <BookingFlow 
        isOpen={isBookingFlowOpen} 
        onClose={() => setIsBookingFlowOpen(false)} 
      />
    </>
  );
}
