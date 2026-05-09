import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const CATEGORIES = ["All", "Bridal", "Sangeet", "Engagement", "Editorial", "Everyday"] as const;

type Category = typeof CATEGORIES[number];

const PORTFOLIO_IMAGES = [
  { id: 1, src: "/images/bridal-1.png", category: "Bridal", title: "Bridal Look" },
  { id: 2, src: "/images/sangeet-1.png", category: "Sangeet", title: "Sangeet Night" },
  { id: 4, src: "/images/engagement-1.png", category: "Engagement", title: "Engagement Glam" },
  { id: 5, src: "/images/editorial-1.png", category: "Editorial", title: "Editorial" },
  { id: 6, src: "/images/bridal-3.png", category: "Bridal", title: "Traditional Bridal" },
  { id: 7, src: "/images/sangeet-2.png", category: "Sangeet", title: "Cocktail Evening" },
  { id: 9, src: "/images/bridal-4.png", category: "Bridal", title: "Soft Bridal" },
  { id: 10, src: "/images/editorial-2.png", category: "Editorial", title: "Fashion Editorial" },
  { id: 12, src: "/images/bridal-2.png", category: "Bridal", title: "Classic Bridal" },
  { id: 13, src: "/images/sangeet-3.png", category: "Sangeet", title: "Party Glam" },
  { id: 14, src: "/images/editorial-3.png", category: "Editorial", title: "Creative Editorial" },
  { id: 15, src: "/images/engagement-3.png", category: "Everyday", title: "Everyday Glam" },
];

function GalleryCard({ image, index }: { image: typeof PORTFOLIO_IMAGES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: "easeOut" }}
      className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-muted"
    >
      <img
        src={image.src}
        alt={image.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
        <p className="text-white/80 font-sans text-xs uppercase tracking-widest mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          {image.category}
        </p>
        <h3 className="text-white font-serif text-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
          {image.title}
        </h3>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredImages = PORTFOLIO_IMAGES.filter(
    img => activeCategory === "All" || img.category === activeCategory
  );

  return (
    <section id="gallery" className="py-24 px-4 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">The Portfolio</h2>

          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-sans text-sm transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-transparent text-muted-foreground hover:bg-primary/10"
                }`}
              >
                {cat === "Everyday" ? "Everyday / Freelance" : cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <GalleryCard key={image.id} image={image} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
