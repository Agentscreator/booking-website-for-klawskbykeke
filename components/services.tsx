"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookingFlow } from "@/components/booking-flow";

const services = [
  {
    name: "Classic Manicure",
    description: "Shape, buff, cuticle care, and polish application",
    price: "$25",
    duration: "30 min",
  },
  {
    name: "Gel Manicure",
    description: "Long-lasting gel polish with LED curing",
    price: "$40",
    duration: "45 min",
  },
  {
    name: "Acrylic Full Set",
    description: "Full acrylic nail extensions with your choice of shape",
    price: "$55",
    duration: "1.5 hrs",
  },
  {
    name: "Acrylic Fill",
    description: "Maintenance fill for existing acrylic nails",
    price: "$40",
    duration: "1 hr",
  },
  {
    name: "Nail Art (per nail)",
    description: "Custom designs, gems, chrome, or hand-painted art",
    price: "$5+",
    duration: "varies",
  },
  {
    name: "Luxury Pedicure",
    description: "Full pedicure with massage and gel polish",
    price: "$50",
    duration: "1 hr",
  },
];

export function Services() {
  const [isBookingFlowOpen, setIsBookingFlowOpen] = useState(false);

  return (
    <>
      <section id="services" className="py-20 md:py-32 relative">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/IMG_9152.JPG.jpeg')",
            backgroundSize: "contain",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat"
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-base md:text-lg tracking-[0.3em] uppercase text-white mb-6 font-medium">
              Services & Pricing
            </p>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-8">
              Services & Pricing
            </h2>
            <p className="mt-4 text-white/90 max-w-lg mx-auto text-lg md:text-xl leading-relaxed">
              Professional nail services tailored to your style and preferences
            </p>
          </div>

          {/* Menu Style Services List */}
          <div className="bg-background/70 backdrop-blur-sm rounded-2xl border border-border/50 p-6 md:p-8 shadow-2xl shadow-primary/20 ring-1 ring-primary/10 hover:shadow-primary/30 transition-all duration-300">
            <div className="space-y-5">
              {services.map((service, index) => (
                <div key={service.name} className="group">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2 mb-1">
                        <h3 className="font-serif text-lg md:text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                          {service.name}
                        </h3>
                        <div className="flex-1 border-b border-dotted border-border/60 mb-1"></div>
                        <span className="text-primary font-bold text-lg md:text-xl lg:text-2xl">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-xs md:text-sm mb-1 leading-relaxed">
                        {service.description}
                      </p>
                      <p className="text-xs text-muted-foreground/70 uppercase tracking-wider">
                        {service.duration}
                      </p>
                    </div>
                  </div>
                  {index < services.length - 1 && (
                    <div className="mt-5 border-b border-border/30"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Pricing Note */}
            <div className="mt-6 pt-4 border-t border-border/30">
              <p className="text-center text-xs md:text-sm text-muted-foreground italic font-light">
                * Prices may vary based on nail length and complexity of design. Contact for custom quotes.
              </p>
            </div>
          </div>

          {/* Book Now Button */}
          <div className="text-center mt-8">
            <Button 
              onClick={() => setIsBookingFlowOpen(true)}
              size="lg" 
              className="text-base px-10 py-4 h-auto rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 shadow-xl"
            >
              Book Now
            </Button>
            <p className="text-xs md:text-sm text-white/80 mt-3 font-medium">
              $20 deposit required to secure your appointment
            </p>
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
