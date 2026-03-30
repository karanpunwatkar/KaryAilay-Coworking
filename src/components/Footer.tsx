const Footer = () => (
  <footer className="bg-foreground py-12 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 mb-10">
        <div>
          <p className="font-heading text-2xl font-bold text-background">
            Kary<span className="text-primary">Ailay</span>
          </p>
          <p className="mt-3 text-background/60 text-sm leading-relaxed">
            Where Work Feels Right. Premium co-working in Baner, Pune.
          </p>
        </div>
        <div>
          <p className="font-heading font-semibold text-background mb-4">Quick Links</p>
          <div className="space-y-2">
            {["About", "Services", "Pricing", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="block text-background/60 text-sm hover:text-primary transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-heading font-semibold text-background mb-4">Follow Us</p>
          <div className="flex gap-4">
            {["Instagram", "LinkedIn", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-background/60 text-sm hover:text-primary transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 pt-8 text-center">
        <p className="text-background/40 text-sm">
          © {new Date().getFullYear()} KaryAilay Co-Working. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
