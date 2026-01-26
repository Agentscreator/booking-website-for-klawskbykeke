"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookingFlow } from "@/components/booking-flow";

export function Hero() {
  const [isBookingFlowOpen, setIsBookingFlowOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center pt-20">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/Stable.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-white leading-tight text-balance">
              Where Beauty Meets Artistry
            </h1>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => setIsBookingFlowOpen(true)}
                size="lg" 
                className="text-base px-8 py-4 h-auto rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90"
              >
                Book Your Appointment
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-base px-8 py-4 h-auto rounded-md bg-background/90 text-foreground border-2 border-foreground/20 font-semibold hover:bg-background hover:border-primary"
              >
                <Link href="#services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <BookingFlow 
        isOpen={isBookingFlowOpen} 
        onClose={() => setIsBookingFlowOpen(false)} 
      />
    </>
  );
}
