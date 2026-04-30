import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-hero-pattern">
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-brand-accent tracking-[0.4em] text-xs font-bold mb-6 uppercase"
        >
          Premier Indian Wedding Planners
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-[1.1] font-medium"
        >
          Crafting <span className="italic font-light">Timeless</span> <br /> Celebrations
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          From regal palace weddings to intimate beach ceremonies, we bring your 
          distinct vision to life with elegance and cultural authenticity.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="w-full sm:w-auto px-10 py-4 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full text-xs tracking-[0.2em] font-bold transition-all shadow-xl">
            VIEW OUR PORTFOLIO
          </button>
          <button className="w-full sm:w-auto px-10 py-4 bg-transparent hover:bg-white/10 text-white border border-white/40 rounded-full text-xs tracking-[0.2em] font-bold transition-all backdrop-blur-sm">
            BOOK A CONSULTATION
          </button>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/60 text-[10px] tracking-[0.4em] uppercase font-bold">Scroll</span>
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 64, 64], opacity: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute top-0 left-0 w-full h-1/3 bg-brand-accent"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
