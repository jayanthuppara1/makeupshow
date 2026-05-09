import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-card px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-secondary/50 rounded-tl-[100px] rounded-br-[100px] -z-10" />
            <img 
              src="/images/artist.png" 
              alt="Manisha Reddy, Indian Bridal Makeup Artist" 
              className="w-full aspect-[4/5] object-cover rounded-tl-[80px] rounded-br-[80px] shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
              The Art of <br/>
              <span className="text-primary italic">Enhancing You</span>
            </h2>
            
            <div className="space-y-6 font-sans text-muted-foreground leading-relaxed text-lg">
              <p>
                Every bride deserves to feel like the most luminous version of herself. For over a decade, I have specialized in South Asian bridal artistry, understanding the delicate balance between cultural tradition and modern elegance.
              </p>
              <p>
                From the soft, dewy glow needed for a morning Mehendi to the rich, majestic glamour of a traditional ceremony and the contemporary allure of a Sangeet night, my approach is highly personalized. 
              </p>
              <p>
                I don't believe in masking who you are; I believe in elevating your natural beauty with meticulous technique, premium products, and a calm, reassuring presence on your biggest day.
              </p>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div className="flex flex-col">
                <span className="font-serif text-4xl text-primary">500+</span>
                <span className="font-sans text-sm uppercase tracking-wider text-muted-foreground mt-2">Brides Styled</span>
              </div>
              <div className="w-[1px] h-12 bg-border" />
              <div className="flex flex-col">
                <span className="font-serif text-4xl text-primary">10+</span>
                <span className="font-sans text-sm uppercase tracking-wider text-muted-foreground mt-2">Years Experience</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
