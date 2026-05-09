import { motion } from "framer-motion";

const REVIEWS = [
  {
    name: "Ananya Sharma",
    occasion: "Bridal Ceremony",
    text: "Priya made me feel like an absolute queen. She understood exactly how to handle my skin tone and gave me a traditional look that wasn't heavy or cakey. The makeup lasted through all the tears and the heat!"
  },
  {
    name: "Ria Patel",
    occasion: "Sangeet Night",
    text: "I wanted something bold and modern for my Sangeet, and she completely delivered. The eye makeup was phenomenal. I received compliments all night long, and looking back at the photos, I've never felt more beautiful."
  },
  {
    name: "Kavya Desai",
    occasion: "Mehendi & Engagement",
    text: "Priya is so calming to have in the dressing room. For my Mehendi, she gave me the most perfect 'glass skin' look. She truly understands Indian features and how to highlight them. Booking her was the best decision."
  }
];

export function Testimonials() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Love Notes</h2>
          <div className="w-16 h-[1px] bg-primary mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-card p-10 rounded-2xl border border-primary/10 relative"
            >
              <div className="text-primary/20 font-serif text-6xl absolute top-6 left-6 leading-none">"</div>
              <p className="font-sans text-muted-foreground relative z-10 leading-relaxed mb-8 italic pt-4">
                {review.text}
              </p>
              <div className="flex flex-col">
                <span className="font-serif text-xl text-foreground">{review.name}</span>
                <span className="font-sans text-xs uppercase tracking-wider text-primary mt-1">{review.occasion}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
