import { motion } from "framer-motion";
import { Sparkles, Heart, Camera, PartyPopper } from "lucide-react";

const SERVICES = [
  {
    icon: Heart,
    title: "Bridal Package",
    description: "The ultimate luxury experience. Full traditional or modern bridal makeup, heavy jewelry setting, dupatta draping, and advanced hairstyling.",
  },
  {
    icon: Sparkles,
    title: "Pre-Wedding Trials",
    description: "A comprehensive 2-hour consultation and makeup trial to perfect your look long before the big day arrives.",
  },
  {
    icon: PartyPopper,
    title: "Sangeet / Engagement",
    description: "Glamorous, high-impact, and long-lasting makeup designed for dancing, harsh stage lights, and celebrating into the night.",
  },
  {
    icon: Camera,
    title: "Editorial / Photoshoot",
    description: "Avant-garde, high-fashion looks for pre-wedding shoots, magazines, or portfolio building.",
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/30 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Service Offerings</h2>
          <p className="font-sans text-muted-foreground max-w-2xl mx-auto">Tailored artistry for every celebration.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon strokeWidth={1.5} size={24} />
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-3">{service.title}</h3>
              <p className="font-sans text-muted-foreground leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="font-sans text-muted-foreground text-sm italic">
            * Destination wedding travel available upon request.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
