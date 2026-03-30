import heroImg from "@/assets/hero-coworking.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background image */}
    <img
      src={heroImg}
      alt="KaryAilay Co-Working Space"
      width={1920}
      height={1080}
      className="absolute inset-0 w-full h-full object-cover"
    />
    {/* Overlay */}
    <div className="absolute inset-0 bg-foreground/70" />

    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <p className="text-primary font-heading font-semibold text-sm md:text-base tracking-widest uppercase mb-4 animate-fade-up">
        KaryAilay Co-Working
      </p>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-primary-foreground leading-tight animate-fade-up" style={{ animationDelay: "0.15s" }}>
        Where Work <br className="hidden sm:block" />
        Feels <span className="text-primary">Right</span>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.3s" }}>
        A premium co-working experience in the heart of Baner, Pune.
        Designed for productivity, built for comfort.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.45s" }}>
        <a
          href="#contact"
          className="gradient-orange text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity hover-lift inline-block"
        >
          Book a Visit
        </a>
        <a
          href="#pricing"
          className="border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:border-primary hover:text-primary transition-colors inline-block"
        >
          View Plans
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
