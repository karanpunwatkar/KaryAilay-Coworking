import { Star } from "lucide-react";

const reviews = [
  {
    name: "Priya Sharma",
    role: "Freelance Designer",
    rating: 5,
    text: "KaryAilay has the best vibe I've found in Pune. The space is clean, the WiFi is insane, and the chai is top-notch. Couldn't ask for more!",
  },
  {
    name: "Rahul Deshmukh",
    role: "Startup Founder",
    rating: 5,
    text: "We moved our small team here and productivity went up immediately. The private cabins are perfect for calls, and the pricing is unbeatable.",
  },
  {
    name: "Sneha Kulkarni",
    role: "Remote Engineer",
    rating: 5,
    text: "I love the 24/7 access. As a night owl, it's rare to find a coworking space that truly lets you work anytime. KaryAilay delivers.",
  },
  {
    name: "Amit Joshi",
    role: "Content Writer",
    rating: 4,
    text: "The lounge area is perfect for brainstorming. It feels like a premium space but at a very reasonable cost. Highly recommended!",
  },
];

const ReviewsSection = () => (
  <section id="reviews" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto text-center">
      <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Testimonials</p>
      <h2 className="section-title">What Our Members Say</h2>
      <p className="section-subtitle">Real stories from real people who chose KaryAilay.</p>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map((r) => (
          <div
            key={r.name}
            className="bg-card rounded-2xl p-6 text-left border border-border hover-lift"
          >
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < r.rating ? "text-primary fill-primary" : "text-border"}
                />
              ))}
            </div>
            <p className="text-sm text-foreground leading-relaxed">"{r.text}"</p>
            <div className="mt-5 pt-4 border-t border-border">
              <p className="font-heading font-semibold text-foreground text-sm">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
