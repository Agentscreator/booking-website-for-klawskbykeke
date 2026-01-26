"use client";

import { useEffect, useState } from "react";
import { Instagram, Camera, Heart, MessageCircle, Share } from "lucide-react";

export function Inspiration() {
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

    const element = document.getElementById("inspiration");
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
    <section id="inspiration" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div className="order-2 lg:order-1">
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-medium">
              Follow & Tag
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-6">
              Get Featured!
            </h2>
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <p className="text-xl md:text-2xl font-light">
                Tag <span className="font-bold text-primary">@_klawsbykeke_</span> 
                <br />Be featured on my page ✨
              </p>
              <p className="text-lg">
                Join our nail community and inspire others with your gorgeous nails.
              </p>
            </div>

            {/* Call to Action */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a 
                href="https://instagram.com/_klawsbykeke_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-xl text-lg"
              >
                <Instagram className="w-6 h-6 mr-3" />
                Follow Me
              </a>
              <div className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-primary-foreground transition-all text-lg">
                <Camera className="w-6 h-6 mr-3" />
                Tag & Shine
              </div>
            </div>
          </div>

          {/* Phone Mockups Side - Now as Social Feed */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className={`flex gap-4 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}>
              {/* First Phone - Instagram Post (Still Image) */}
              <div className="w-36 sm:w-44 h-72 sm:h-80 bg-foreground/90 rounded-[2rem] p-1.5 shadow-2xl shadow-foreground/20 -rotate-6">
                <div className="w-full h-full bg-black rounded-[1.6rem] overflow-hidden relative">
                  <img 
                    src="/nail-video-frame.jpg" 
                    alt="Nail art inspiration" 
                    className="w-full h-full object-cover"
                  />
                  {/* Instagram UI Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30">
                    {/* Top bar */}
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between text-white text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-[8px] font-bold">K</span>
                        </div>
                        <span className="font-medium">_klawsbykeke_</span>
                      </div>
                      <div className="text-white">•••</div>
                    </div>
                    
                    {/* Bottom engagement */}
                    <div className="absolute bottom-2 left-2 right-2">
                      {/* Post text overlay */}
                      <div className="mb-3 text-center">
                        <div className="bg-black/50 rounded-lg p-2 text-white text-xs">
                          <div className="font-bold">Fresh Set Alert! 💅</div>
                          <div className="opacity-80">Tag us in your posts!</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mb-2">
                        <Heart className="w-4 h-4 text-red-500" fill="currentColor" />
                        <MessageCircle className="w-4 h-4 text-white" />
                        <Share className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-white text-[10px]">
                        <div className="font-semibold">347 likes</div>
                        <div className="opacity-80">#KlawsByKeke #NailArt</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Second Phone - Instagram Story (Continuous Video) */}
              <div className="w-36 sm:w-44 h-72 sm:h-80 bg-foreground/90 rounded-[2rem] p-1.5 shadow-2xl shadow-foreground/20 rotate-6 mt-8">
                <div className="w-full h-full bg-black rounded-[1.6rem] overflow-hidden relative">
                  <video 
                    className="w-full h-full object-cover"
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    preload="metadata"
                    style={{ objectFit: 'cover' }}
                    onLoadStart={() => console.log('Video loading started')}
                    onCanPlay={() => console.log('Video can play')}
                    onPlay={() => console.log('Video started playing')}
                    onError={(e) => {
                      console.log('Video error:', e);
                      console.log('Video error details:', e.currentTarget.error);
                    }}
                    onLoadedData={() => console.log('Video data loaded')}
                  >
                    <source src="/nail-video.mp4" type="video/mp4" />
                    <source src="/233b740a81ee4775a6cc12bc3a04d2ba.MOV" type="video/quicktime" />
                    Your browser does not support the video tag.
                  </video>
                  {/* Instagram Story UI Overlay - Minimal */}
                  <div className="absolute inset-0">
                    {/* Story progress bar */}
                    <div className="absolute top-2 left-2 right-2">
                      <div className="h-0.5 bg-white/30 rounded-full">
                        <div className="h-full w-3/4 bg-white rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Story header */}
                    <div className="absolute top-4 left-2 right-2 flex items-center justify-between text-white text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-[8px] font-bold">K</span>
                        </div>
                        <span className="font-medium">_klawsbykeke_</span>
                        <span className="opacity-60">2h</span>
                      </div>
                    </div>

                    {/* Story interaction - minimal */}
                    <div className="absolute bottom-4 left-2 right-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white text-xs">
                        <Heart className="w-4 h-4" />
                        <MessageCircle className="w-4 h-4" />
                      </div>
                      <div className="text-white text-xs opacity-60">
                        Send message
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Simple Feature Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-3xl p-12 border border-purple-200/50 dark:border-purple-800/50">
            <h3 className="font-serif text-3xl font-semibold mb-8">Ready to Shine?</h3>
            
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-xl mb-2">Follow</h4>
                <p className="text-muted-foreground">@_klawsbykeke_</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-xl mb-2">Tag</h4>
                <p className="text-muted-foreground">Show your nails</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" fill="currentColor" />
                </div>
                <h4 className="font-bold text-xl mb-2">Shine</h4>
                <p className="text-muted-foreground">Get featured</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <span className="px-6 py-3 bg-primary/10 text-primary rounded-full text-lg font-semibold">#KlawsByKeke</span>
              <span className="px-6 py-3 bg-primary/10 text-primary rounded-full text-lg font-semibold">@_klawsbykeke_</span>
            </div>
            
            <p className="text-lg text-muted-foreground font-light">
              Your nails could be next ✨
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}