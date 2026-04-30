import { 
  Award, 
  Users, 
  Heart, 
  MapPin, 
  CheckCircle 
} from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: "Wedding Specialists",
    description: "Dedicated to crafting seamless, stylish, and stress-free weddings."
  },
  {
    icon: Users,
    title: "Personalized Approach",
    description: "Fresh creativity meets decades of expertise for bespoke celebrations."
  },
  {
    icon: Heart,
    title: "End-to-End Services",
    description: "Decor, logistics, hospitality, artists, and more - all under one roof."
  },
  {
    icon: MapPin,
    title: "Destination Expertise",
    description: "Masters of Udaipur's palaces and luxury venues across India."
  },
  {
    icon: CheckCircle,
    title: "Flawless Execution",
    description: "Detail-driven planning ensuring you enjoy every moment, worry-free."
  }
];

const WhyUs = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-serif mb-4">
          Why <span className="italic text-brand-accent">Event Basket?</span>
        </h2>
        <p className="text-[11px] tracking-[0.4em] uppercase text-white/40 font-bold">
          The difference is in the detail
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-12">
        {reasons.map((reason, index) => (
          <div key={index} className="text-center group">
            <div className="mb-8 inline-block p-6 rounded-full bg-white/5 group-hover:bg-brand-accent transition-all duration-500 scale-110">
              <reason.icon className="w-8 h-8 text-white group-hover:text-brand-dark" strokeWidth={1} />
            </div>
            <h3 className="text-base font-bold tracking-[0.2em] uppercase mb-4 px-2 text-brand-accent">
              {reason.title}
            </h3>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyUs;
