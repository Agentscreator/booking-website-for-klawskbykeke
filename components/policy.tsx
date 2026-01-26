import { Shield, Clock, CreditCard, Calendar, AlertCircle, CheckCircle } from "lucide-react";

const policies = [
  {
    icon: CreditCard,
    title: "Deposit & Payment",
    items: [
      "A $20 non-refundable deposit is required to secure your appointment",
      "Deposit will be applied to your service total",
      "Payment accepted: Cash, Zelle, CashApp, and Venmo",
      "Full payment is due at the time of service"
    ]
  },
  {
    icon: Calendar,
    title: "Booking & Cancellation",
    items: [
      "Cancellations require 24-hour notice to reschedule without losing deposit",
      "No-shows will forfeit their deposit",
      "Same-day cancellations will forfeit deposit",
      "Appointments can be rescheduled with proper notice"
    ]
  },
  {
    icon: Clock,
    title: "Punctuality",
    items: [
      "Please arrive on time for your scheduled appointment",
      "Late arrivals of 15+ minutes may result in shortened service",
      "Excessive lateness may require rescheduling",
      "We respect your time and ask that you respect ours"
    ]
  },
  {
    icon: Shield,
    title: "Health & Safety",
    items: [
      "Please arrive with clean, polish-free nails when possible",
      "Inform us of any allergies or sensitivities beforehand",
      "All tools are properly sanitized between clients",
      "If you're feeling unwell, please reschedule your appointment"
    ]
  },
  {
    icon: AlertCircle,
    title: "Service Guidelines",
    items: [
      "Prices may vary based on nail length and design complexity",
      "Custom designs require consultation and may incur additional charges",
      "We reserve the right to refuse service if safety is compromised",
      "Photos may be taken for portfolio purposes (with permission)"
    ]
  },
  {
    icon: CheckCircle,
    title: "Studio Policies",
    items: [
      "Home-based studio address provided upon booking confirmation",
      "Please be respectful of the residential setting",
      "Children must be supervised at all times",
      "We maintain a professional, relaxing environment"
    ]
  }
];

export function Policy() {
  return (
    <section id="policy" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-medium">
            Studio Policies
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground">
            Important Information
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Please review our policies to ensure a smooth and enjoyable experience 
            for everyone. These guidelines help us maintain quality service and a 
            professional environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {policies.map((policy) => (
            <div
              key={policy.title}
              className="bg-background/80 backdrop-blur-sm rounded-xl border border-border/50 p-6 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <policy.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {policy.title}
                </h3>
              </div>
              
              <ul className="space-y-3">
                {policy.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 max-w-2xl mx-auto">
            <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
              Questions About Our Policies?
            </h3>
            <p className="text-muted-foreground mb-4">
              If you have any questions or concerns about our policies, please don't 
              hesitate to reach out. We're here to help make your experience as 
              smooth as possible.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}