"use client";

import React from "react"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { BookingFlow } from "@/components/booking-flow";

export function Booking() {
  const [isBookingFlowOpen, setIsBookingFlowOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return (
      <section id="book" className="py-20 md:py-32 relative">
        <div className="absolute inset-0 z-0 bg-jade opacity-20" />
        <div className="absolute inset-0 z-0 bg-card/80" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Request Received!
          </h2>
          <p className="text-muted-foreground mb-8">
            Thank you for your booking request! I&apos;ll get back to you within
            24 hours to confirm your appointment.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline">
            Submit Another Request
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="book" className="py-20 md:py-32 relative">
        <div className="absolute inset-0 z-0 bg-jade opacity-20" />
        <div className="absolute inset-0 z-0 bg-card/80" />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-medium">
                Book Now
              </p>
              <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-6">
                Ready for Beautiful Nails?
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-8">
                Use our easy booking system to select your services, choose your preferred time, 
                and secure your appointment with just a few clicks.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CalendarDays className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Studio Hours
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Tuesday - Saturday: 10am - 7pm
                      <br />
                      Sunday - Monday: Closed
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-secondary/50 rounded-lg border border-border/50">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Deposit Required:</strong>{" "}
                    A $20 non-refundable deposit is required to secure your
                    appointment. This will be applied to your service total.
                  </p>
                </div>
              </div>
            </div>

            <Card className="border-border/50">
              <CardContent className="p-6 md:p-8">
                <div className="text-center space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold mb-2">
                      Book Your Appointment
                    </h3>
                    <p className="text-muted-foreground">
                      Select services, choose your time, and confirm your booking
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium">Step 1</span>
                      <span className="text-sm text-muted-foreground">Choose Services</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium">Step 2</span>
                      <span className="text-sm text-muted-foreground">Select Date & Time</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium">Step 3</span>
                      <span className="text-sm text-muted-foreground">Your Information</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium">Step 4</span>
                      <span className="text-sm text-muted-foreground">Confirm Booking</span>
                    </div>
                  </div>

                  <Button 
                    onClick={() => setIsBookingFlowOpen(true)}
                    className="w-full text-lg px-12 py-6 h-auto rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90"
                  >
                    Start Booking Process
                  </Button>

                  <p className="text-xs text-muted-foreground">
                    Real-time availability • Instant confirmation • Secure booking
                  </p>
                </div>
              </CardContent>
            </Card>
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
