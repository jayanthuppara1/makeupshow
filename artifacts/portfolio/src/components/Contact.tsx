import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, Instagram } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    occasion: "Bridal",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry: ${formData.occasion} on ${formData.date}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\r\nPhone: ${formData.phone}\r\nEmail: ${formData.email}\r\n\r\n${formData.message}`
    );
    window.location.href = `mailto:manishareddy@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 px-4 bg-card relative">
      <div className="absolute inset-0 bg-[url('/images/bridal-4.png')] bg-cover bg-center opacity-[0.03] grayscale pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-24">
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Let's Connect</h2>
            <p className="font-sans text-muted-foreground mb-12 leading-relaxed">
              I take on a limited number of bookings per year to ensure each client receives the attention and care they deserve. Please reach out early to secure your date.
            </p>

            <div className="space-y-6">
              <a href="mailto:manishareddy@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Mail size={18} />
                </div>
                <span className="font-sans">manishareddy@gmail.com</span>
              </a>
              <a href="tel:6822417652" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Phone size={18} />
                </div>
                <span className="font-sans">682-241-7652</span>
              </a>
              <a href="https://instagram.com/manishareddymua" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Instagram size={18} />
                </div>
                <span className="font-sans">@manishareddymua</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-3 bg-background p-8 md:p-10 rounded-2xl shadow-sm border border-border"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Full Name</label>
                  <input 
                    required
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-colors font-sans text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Email</label>
                  <input 
                    required
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-colors font-sans text-foreground"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-colors font-sans text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-xs uppercase tracking-wider text-muted-forerations">Event Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-colors font-sans text-foreground"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Occasion Type</label>
                <select 
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-colors font-sans text-foreground appearance-none"
                >
                  <option value="Bridal">Bridal Ceremony</option>
                  <option value="Sangeet">Sangeet / Cocktail</option>
                  <option value="Engagement">Engagement</option>
                  <option value="Editorial / Photoshoot">Editorial / Photoshoot</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Special Requests / Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-colors font-sans text-foreground resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded-full font-sans uppercase tracking-widest text-sm transition-all duration-300 mt-4"
              >
                Send Enquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
