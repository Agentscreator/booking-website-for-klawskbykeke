import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 z-0 bg-leaves">
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-primary-foreground">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-4 font-medium">
              Contact
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">
              Get in Touch
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-8">
              Have questions? Want to discuss a custom design? Feel free to
              reach out through any of the channels below.
            </p>

            <div className="space-y-6">
              <Link
                href="tel:+15551234567"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Phone</p>
                  <p className="font-medium">(555) 123-4567</p>
                </div>
              </Link>

              <Link
                href="mailto:hello@klawsbykeke.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Email</p>
                  <p className="font-medium">hello@klawsbykeke.com</p>
                </div>
              </Link>

              <Link
                href="https://instagram.com/_klawsbykeke_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Instagram</p>
                  <p className="font-medium">@_klawsbykeke_</p>
                </div>
              </Link>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Location</p>
                  <p className="font-medium">Winter Haven, Florida</p>
                  <p className="text-sm text-primary-foreground/60">
                    Home-based studio · Address provided upon booking
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="p-8 bg-primary-foreground/5 rounded-2xl border border-primary-foreground/10">
              <h3 className="font-serif text-2xl font-semibold mb-4">
                Policies
              </h3>
              <ul className="space-y-3 text-primary-foreground/80 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60 mt-2 shrink-0" />
                  <span>
                    A $20 deposit is required to book and is non-refundable.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60 mt-2 shrink-0" />
                  <span>
                    Please arrive with clean, polish-free nails when possible.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60 mt-2 shrink-0" />
                  <span>
                    Cancellations require 24-hour notice to reschedule without
                    losing deposit.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60 mt-2 shrink-0" />
                  <span>
                    Late arrivals of 15+ minutes may result in a shortened
                    service or rescheduling.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60 mt-2 shrink-0" />
                  <span>
                    Payment accepted: Cash, Zelle, CashApp, and Venmo.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
