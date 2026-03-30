import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const images = [
  { src: g1, alt: "Open workspace" },
  { src: g2, alt: "Private cabins" },
  { src: g3, alt: "Meeting room" },
  { src: g4, alt: "Lounge area" },
  { src: g5, alt: "Café & kitchen" },
  { src: g6, alt: "Terrace" },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding bg-background">
    <div className="max-w-7xl mx-auto text-center">
      <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Our Space</p>
      <h2 className="section-title">Take a Look Inside</h2>
      <p className="section-subtitle">A glimpse of the KaryAilay experience.</p>

      <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-2xl group aspect-[4/3]"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              width={800}
              height={600}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-end p-4">
              <p className="text-primary-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                {img.alt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
