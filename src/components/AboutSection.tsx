import galleryImg from "@/assets/gallery-1.jpg";

const AboutSection = () => (
  <section id="about" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">About Us</p>
        <h2 className="section-title">More Than Just<br />a Workspace</h2>
        <p className="section-subtitle text-left mx-0 mt-6 leading-relaxed">
          KaryAilay Co-Working is a thoughtfully designed co-working space located in the vibrant
          neighborhood of Baner, Pune. We believe great work happens when you feel at home — so we've
          created a space that blends affordability with a premium experience.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          From freelancers and startups to remote professionals, our community thrives on collaboration,
          comfort, and the perfect cup of chai. Whether you need a quiet corner or a buzzing open desk,
          KaryAilay has you covered.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-6">
          {[
            { num: "50+", label: "Seats" },
            { num: "24/7", label: "Access" },
            { num: "100+", label: "Members" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl md:text-3xl font-heading font-bold text-primary">{stat.num}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <img
          src={galleryImg}
          alt="KaryAilay workspace"
          loading="lazy"
          width={800}
          height={600}
          className="rounded-2xl shadow-2xl w-full object-cover"
        />
        <div className="absolute -bottom-6 -left-6 gradient-orange rounded-2xl p-6 shadow-xl hidden md:block">
          <p className="text-primary-foreground font-heading font-bold text-lg">Baner, Pune</p>
          <p className="text-primary-foreground/80 text-sm">Premium &amp; Affordable</p>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
