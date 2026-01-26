import { Heart, Sparkles, Clock, Home } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Personalized Care",
    description:
      "One-on-one attention in a relaxed, private setting just for you.",
  },
  {
    icon: Sparkles,
    title: "Quality Products",
    description:
      "Premium, long-lasting products that keep your nails healthy and beautiful.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description:
      "Evening and weekend appointments available to fit your busy life.",
  },
  {
    icon: Home,
    title: "Cozy Atmosphere",
    description:
      "Enjoy a comfortable, home-based studio experience away from the crowds.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative bg-background">
      <div className="absolute inset-0 z-0 bg-leaves opacity-5" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-medium">
              About Me
            </p>
            <div className="flex items-center gap-6 mb-6">
              <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground">
                Hi, I&apos;m Keke
              </h2>
              {/* Profile photo placeholder */}
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-muted border-4 border-primary/20 flex items-center justify-center shrink-0">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary/40 text-xs md:text-sm font-medium">Photo</span>
                </div>
              </div>
            </div>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                Welcome to Klaws by Keke! I&apos;m a passionate nail artist
                based in Winter Haven, Florida, dedicated to making you feel
                beautiful and confident.
              </p>
              <p>
                With years of experience in nail artistry, I specialize in
                creating stunning custom designs that reflect your unique style.
                From elegant and classic to bold and trendy, I love bringing
                your nail visions to life.
              </p>
              <p>
                My home-based studio offers a relaxing, private environment
                where you can unwind while I work my magic on your nails.
                Quality, cleanliness, and your satisfaction are my top
                priorities.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-4 bg-card rounded-lg border border-border/50"
              >
                <feature.icon className="w-6 h-6 text-primary mb-2" />
                <h3 className="font-serif text-base font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
