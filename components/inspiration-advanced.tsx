"use client";

import { useEffect, useState } from "react";

interface PhoneMockupProps {
  src: string;
  alt: string;
  rotation: string;
  marginTop?: string;
  size?: "sm" | "md" | "lg";
  type?: "image" | "video";
}

const PhoneMockup = ({ 
  src, 
  alt, 
  rotation, 
  marginTop = "", 
  size = "md",
  type = "image" 
}: PhoneMockupProps) => {
  const sizeClasses = {
    sm: "w-32 sm:w-36 h-64 sm:h-72",
    md: "w-36 sm:w-44 h-72 sm:h-80", 
    lg: "w-40 sm:w-48 h-80 sm:h-96"
  };

  return (
    <div className={`${sizeClasses[size]} bg-foreground/90 rounded-[2rem] p-1.5 shadow-2xl shadow-foreground/20 ${rotation} ${marginTop}`}>
      <div className="w-full h-full bg-black rounded-[1.6rem] overflow-hidden">
        {type === "video" ? (
          <video 
            className="w-full h-full object-cover"
            autoPlay 
            muted 
            loop 
            playsInline
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <img 
            src={src} 
            alt={alt} 
            className="w-full h-full object-cover"
          />
        )}
      </div>
    </div>
  );
};

export function InspirationAdvanced() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("inspiration-advanced");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="inspiration-advanced" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-medium">
            Inspiration Gallery
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-6">
            Nail Art Showcase
          </h2>
          <p className="text-foreground/80 max-w-2xl mx-auto">
            Discover endless possibilities for your next manicure. From elegant classics 
            to bold statement pieces, let these inspirations guide your style journey.
          </p>
        </div>

        {/* Phone Mockups Grid */}
        <div className="flex justify-center">
          <div className={`flex flex-wrap justify-center gap-6 max-w-4xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}>
            
            {/* Layout Option 1: Two Phone Classic */}
            <div className="flex gap-4">
              <PhoneMockup
                src="/Inspos/IMG_9025.jpg"
                alt="Elegant nail art design"
                rotation="-rotate-6"
                size="md"
              />
              <PhoneMockup
                src="/Video.MOV"
                alt="Nail art process video"
                rotation="rotate-6"
                marginTop="mt-8"
                size="md"
                type="video"
              />
            </div>

            {/* Layout Option 2: Three Phone Cascade (uncomment to use) */}
            {/*
            <PhoneMockup
              src="/Inspos/IMG_9026.jpg"
              alt="Creative nail art"
              rotation="-rotate-3"
              marginTop="mt-4"
              size="sm"
            />
            */}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-foreground/60 mb-6">
            Ready to bring your vision to life?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#book" 
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Book Your Appointment
            </a>
            <a 
              href="#gallery" 
              className="inline-flex items-center justify-center px-8 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors"
            >
              View Full Gallery
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Alternative Layout Components for different arrangements:

export function InspirationStack() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("inspiration-stack");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="inspiration-stack" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center">
          {/* Stacked Phone Layout */}
          <div className={`relative transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}>
            {/* Background Phone */}
            <PhoneMockup
              src="/Inspos/IMG_9025.jpg"
              alt="Background nail art"
              rotation="rotate-12"
              size="lg"
            />
            {/* Foreground Phone */}
            <div className="absolute -top-8 -left-8">
              <PhoneMockup
                src="/Video.MOV"
                alt="Foreground nail art video"
                rotation="-rotate-6"
                size="md"
                type="video"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}