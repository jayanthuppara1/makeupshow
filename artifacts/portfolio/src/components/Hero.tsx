import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background/50 to-background z-10" />
        <img 
          src="/images/bridal-2.png" 
          alt="Manisha Reddy Makeup Artistry" 
          className="w-full h-full object-cover object-center opacity-40 blur-[2px]"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="font-sans text-sm md:text-base uppercase tracking-[0.3em] text-primary-foreground/70 mb-6">
            Indian Bridal & Makeup Artist
          </p>
        </motion.div>

        <motion.h1 
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-8 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          Manisha Reddy
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex justify-center mb-12"
        >
          <div className="w-24 h-[1px] bg-primary/50" />
        </motion.div>

        <motion.p 
          className="font-sans text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
        >
          Crafting timeless, elegant looks for your most cherished moments. 
          Specializing in culturally rooted yet modern Indian bridal and editorial beauty.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
          className="mt-12"
        >
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary/20 hover:bg-primary/40 border border-primary/30 text-primary-foreground px-8 py-4 rounded-full font-sans uppercase tracking-widest text-sm transition-all duration-300 hover:scale-105"
          >
            Inquire for your dates
          </button>
        </motion.div>
      </div>
    </section>
  );
}
