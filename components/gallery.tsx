"use client";

import Image from "next/image";
import { useState } from "react";

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Elegant sage green nail art" },
  { src: "/images/gallery-2.jpg", alt: "Neutral toned French tips" },
  { src: "/images/gallery-3.jpg", alt: "Custom nail design with gems" },
  { src: "/images/gallery-4.jpg", alt: "Minimalist nail art" },
  { src: "/images/gallery-5.jpg", alt: "Trendy abstract nail design" },
  { src: "/images/gallery-6.jpg", alt: "Classic red manicure" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-32 relative bg-secondary/30">
      <div className="absolute inset-0 z-0 bg-leaves opacity-10" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-medium">
            Gallery
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground">
            My Work
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Browse through some of my favorite creations and get inspired for
            your next appointment.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              onClick={() => setSelectedImage(image.src)}
              className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </button>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">
          Follow me on Instagram for more nail inspiration!
        </p>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-3xl max-h-[80vh] aspect-square w-full">
            <Image
              src={selectedImage || "/placeholder.svg"}
              alt="Gallery image"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
