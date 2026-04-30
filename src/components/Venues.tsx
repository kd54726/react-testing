import { motion } from 'framer-motion';

const venues = [
  {
    name: "The Royal Pavilion",
    location: "JAIPUR",
    description: "An architectural marvel offering a regal backdrop with intricate carvings and expansive courtyards.",
    image: "https://images.unsplash.com/photo-1590050752117-23a9d7fc20c0?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Azure Sands Resort",
    location: "GOA",
    description: "A luxury beachside retreat perfect for intimate soulful traditional musicians and vibrant sundowner parties.",
    image: "https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Umaid Lake Palace",
    location: "UDAIPUR",
    description: "Floating like a jewel on Lake Pichola, this venue defines the pinnacle of heritage luxury.",
    image: "https://images.unsplash.com/photo-1512423171350-058864757513?auto=format&fit=crop&q=80&w=800"
  }
];

const Venues = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Iconic <span className="italic text-accent">Venues</span>
          </h2>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted font-semibold">
            Where dreams find a home
          </p>
        </div>
        <p className="max-w-md text-[14px] text-muted italic text-right md:text-right">
          "We partner with India's most prestigious properties to ensure your celebration is held in a space as extraordinary as your love."
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {venues.map((venue, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group border border-gray-100"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src={venue.image} 
                alt={venue.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-serif text-primary">{venue.name}</h3>
                <div className="flex items-center gap-1 text-[9px] font-bold text-accent bg-accent/5 px-2 py-0.5 rounded-full border border-accent/10">
                  <span className="w-1 h-1 bg-accent rounded-full animate-pulse" />
                  {venue.location}
                </div>
              </div>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {venue.description}
              </p>
              <button className="text-[10px] tracking-widest uppercase font-bold text-primary group-hover:text-accent flex items-center gap-2 transition-colors">
                Explore Venue
                <span className="text-lg">›</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Venues;
