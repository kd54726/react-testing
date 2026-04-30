import { motion } from 'framer-motion';

const images = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1519225495810-751bd511cc50?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1507503978644-27faa2b092bc?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1514525253361-bee87184f4ed?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1502633596451-c30a21216ccc?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1512423171350-058864757513?auto=format&fit=crop&q=80&w=600"
];

const Gallery = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Past <span className="italic text-accent">Masterpieces</span>
          </h2>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted font-semibold">
            Our Wedding Gallery
          </p>
        </div>
        <p className="max-w-xs text-[14px] text-muted italic text-right leading-loose">
          "A glimpse into the celebrations we've had the honor of orchestrating across the globe."
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
        {images.map((src, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="overflow-hidden rounded-2xl"
          >
            <img 
              src={src} 
              alt={`Wedding moment ${index + 1}`}
              className="w-full h-auto object-cover hover:scale-110 transition-transform duration-700 cursor-zoom-in"
              loading="lazy"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
