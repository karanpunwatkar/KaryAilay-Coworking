import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", phone: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    formDataToSend.append("access_key", "3af414ca-201b-43a5-b4f6-e9de22a84c26"); // 👉 paste your key here
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("phone", formData.phone);
    formDataToSend.append("message", formData.message);


    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formDataToSend,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("Message sent successfully!");
        } else {
          alert("Something went wrong");
        }
      });
    setFormData({ name: "", email: "", message: "", phone: "" });
  };

  return (
    <section id="contact" className="section-padding bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">Get in Touch</p>
          <h2 className="section-title">Visit Us Today</h2>
          <p className="section-subtitle">Drop by, call us, or fill out the form — we'd love to show you around.</p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-12">
          {/* Contact info + Map */}
          <div>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shrink-0">
                  <Phone className="text-primary-foreground" size={20} />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground">Phone</p>
                  <a href="tel:9922962127" className="text-muted-foreground hover:text-primary transition-colors">
                    9922962127
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shrink-0">
                  <Mail className="text-primary-foreground" size={20} />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground">Email</p>
                  <a href="mailto:ranjitmaane@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    karyailaycoworking@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shrink-0">
                  <MapPin className="text-primary-foreground" size={20} />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground">Address</p>
                  <p className="text-muted-foreground text-sm">
                    17/1/2, Aaradhya Ln, Behind Fat Cook Hotel, Ira Bakery,<br />
                    Balewadi Phata, Baner, Pune, Maharashtra 411045
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden border border-border shadow-lg">
              <iframe
                title="KaryAilay Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.0904903235737!2d73.77546877592822!3d18.569958667662345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf69aea906d7%3A0x7bc4cb9b21305f99!2sKaryAilay%20Co-Working!5e0!3m2!1sen!2sin!4v1775207430435!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 border border-border shadow-lg space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                placeholder="1234567890"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Message</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition resize-none"
                placeholder="I'd like to book a visit..."
              />
            </div>
            <button
              type="submit"
              className="w-full gradient-orange text-primary-foreground py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
