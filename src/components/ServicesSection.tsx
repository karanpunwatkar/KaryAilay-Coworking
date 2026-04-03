import { Coffee, Wifi, Users, Clock, Lock } from "lucide-react";

const services = [
  { icon: Coffee, title: "Complimentary Beverage", desc: "Enjoy one complimentary chai or coffee daily. Additional beverages are available at a nominal cost." },
  { icon: Users, title: "Community & Networking", desc: "Engage with a vibrant community of founders, freelancers, and professionals through regular events." },
  { icon: Wifi, title: "High-Speed WiFi", desc: "Blazing-fast internet with backup for uninterrupted connectivity." },
  { icon: Users, title: "Meeting Rooms", desc: "Fully equipped conference rooms for team meetings and pitches." },
  { icon: Clock, title: "24/7 Access", desc: "Round-the-clock access for members who work on their own schedule." },
  { icon: Lock, title: "Secure Storage", desc: "Access personal lockers to safely store your belongings with ease." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-secondary/50">
    <div className="max-w-7xl mx-auto text-center">
      <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">What We Offer</p>
      <h2 className="section-title">Services & Amenities</h2>
      <p className="section-subtitle">Everything you need to do your best work, all under one roof.</p>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="bg-card rounded-2xl p-8 text-left hover-lift border border-border group"
          >
            <div className="w-14 h-14 rounded-xl gradient-orange flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <s.icon className="text-primary-foreground" size={26} />
            </div>
            <h3 className="font-heading font-semibold text-lg text-foreground">{s.title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
