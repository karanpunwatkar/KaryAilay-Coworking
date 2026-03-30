import { Check, Star } from "lucide-react";

const plans = [
  {
    title: "Half Day Pass",
    price: "₹250",
    duration: "per session · 4 hours",
    features: ["Flexible 4-hour access", "WiFi & power backup", "Complimentary tea or coffee"],
    popular: false,
  },
  {
    title: "Full Day Pass",
    price: "₹500",
    duration: "per day · 9 hours",
    features: ["Full 9-hour access", "Dedicated desk", "Locker access", "Unlimited tea & coffee"],
    popular: true,
  },
  {
    title: "Monthly Membership",
    price: "₹4,000",
    duration: "per month · unlimited days",
    features: ["Fixed dedicated seat", "Unlimited access", "Priority booking", "Community access"],
    popular: false,
  },
];

const PricingSection = () => (
  <section id="pricing" className="section-padding bg-secondary/50">
    <div className="max-w-7xl mx-auto text-center">
      <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">KaryAilay Plans</p>
      <h2 className="section-title">Simple, Transparent Pricing</h2>
      <p className="section-subtitle">
        All plans include high-speed WiFi, air conditioning, complimentary tea/coffee, and printing services.
      </p>

      <div className="mt-14 grid md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => (
          <div
            key={plan.title}
            className={`relative bg-card rounded-2xl p-8 text-left hover-lift border transition-all ${
              plan.popular
                ? "border-primary shadow-2xl scale-[1.03] md:scale-105 ring-2 ring-primary/20"
                : "border-border shadow-lg"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 gradient-orange text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                <Star size={12} fill="currentColor" /> MOST POPULAR
              </div>
            )}

            <h3 className="font-heading font-semibold text-xl text-foreground mt-2">{plan.title}</h3>
            <div className="mt-4">
              <span className="text-4xl md:text-5xl font-heading font-bold text-foreground">{plan.price}</span>
            </div>
            <p className="text-muted-foreground text-sm mt-1">{plan.duration}</p>

            <ul className="mt-8 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                  <Check className="text-primary mt-0.5 shrink-0" size={18} />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`mt-8 block text-center py-3.5 rounded-xl font-semibold transition-all ${
                plan.popular
                  ? "gradient-orange text-primary-foreground hover:opacity-90"
                  : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              Get Started
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
