import { motion } from 'framer-motion';

const services = [
  {
    title: "Wedding Events",
    description: "Crafting grand, personalized celebrations that honor your traditions and tell your unique love story with elegance.",
    image: "https://images.unsplash.com/photo-1519225495810-751bd511cc50?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Artist Management",
    description: "Curating world-class entertainment, from soulful traditional musicians to high-energy performers for your sangeet.",
    image: "https://images.unsplash.com/photo-1514525253361-bee87184f4ed?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Social Gatherings",
    description: "Elegant coordination for life's biggest milestones—anniversaries, birthdays, and cherished family reunions.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800"
  }
];

const Services = () => {
  return (
    <section id="events" className="py-24 px-6 md:px-12 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-serif mb-4">
          The Event Basket <span className="italic text-brand-accent">Curation</span>
        </h2>
        <p className="text-[11px] tracking-[0.4em] uppercase text-white/40 font-bold">
          Our Bespoke Services
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {services.map((service, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group cursor-pointer border border-white/10 p-6 rounded-2xl hover:border-brand-accent/30 transition-colors"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl mb-8 relative">
              <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
              />
            </div>
            <h3 className="text-3xl font-serif mb-4 text-brand-accent">{service.title}</h3>
            <p className="text-white/60 text-base leading-relaxed font-light">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
