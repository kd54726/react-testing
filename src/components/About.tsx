import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-brand-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl">
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000" 
              alt="Luxury wedding table setting" 
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="absolute -bottom-10 -right-6 md:-right-10 bg-brand-primary py-7 px-10 text-white max-w-xs shadow-2xl rounded-2xl"
          >
            <p className="italic font-serif text-xl mb-4 text-white/95 leading-relaxed">
              "We don't just plan events; we weave stories of love."
            </p>
            <div className="text-brand-accent text-[11px] tracking-[0.2em] font-bold uppercase">
              — EVENT BASKET TEAM
            </div>
          </motion.div>
        </div>
        
        <div>
          <div className="mb-8">
            <h2 className="text-5xl md:text-7xl mb-4 leading-tight text-brand-dark">
              Our Legacy of <br />
              <span className="italic text-brand-primary">Excellence</span>
            </h2>
            <div className="w-20 h-1.5 bg-brand-accent" />
          </div>
          
          <div className="space-y-6 text-[#4a5565] text-lg leading-relaxed font-light">
            <p>
              At Event Basket, we don't just plan weddings - we design experiences 
              that feel like poetry in motion.
            </p>
            <p>
              Rooted in the rich cultural heart of Rajasthan and built on a passion 
              for curating beautiful moments, Event Basket was born to serve 
              couples who seek more than just a celebration. We believe a 
              wedding should feel like you - refined, emotional, and 
              effortlessly joyful.
            </p>
            <p>
              Whether it's a regal palace wedding in Udaipur or a vibrant mehendi 
              drenched in marigold hues, our team tailors every event to match 
              your unique love story.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 mt-12 py-10 border-y border-brand-primary/10">
            <div>
              <div className="text-4xl font-serif text-brand-primary mb-1">200+</div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-brand-dark/50 font-bold">Weddings Planned</div>
            </div>
            <div>
              <div className="text-4xl font-serif text-brand-primary mb-1">13+</div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-brand-dark/50 font-bold">Destinations Covered</div>
            </div>
          </div>
          
          <button className="mt-12 group flex items-center gap-6 text-brand-dark font-bold text-[11px] tracking-[0.3em] uppercase hover:text-brand-accent transition-colors">
            Our Wedding Story
            <span className="w-16 h-[2px] bg-brand-primary group-hover:bg-brand-accent group-hover:w-24 transition-all" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
