import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Event Basket made our dream wedding a reality. Their attention to detail and cultural understanding of our traditions was unmatched. We couldn't have asked for a better team.",
    author: "Priyanka & Rahul",
    role: "HAPPY COUPLE"
  },
  {
    quote: "As a parent, I was stressed about the logistics, but Event Basket handled everything with such grace. The decor was breathtaking and every guest was impressed.",
    author: "Mrs. Kapoor",
    role: "MOTHER OF THE BRIDE"
  },
  {
    quote: "The sangeet was the highlight of our wedding! The energy, the lighting, and the flow of events were perfect. Thank you for making our celebration truly special.",
    author: "Anjali & Vikram",
    role: "HAPPY COUPLE"
  },
  {
    quote: "The most seamless destination wedding experience! From coordinating 300 guests in Udaipur to the stunning mandap decor, Event Basket exceeded every expectation.",
    author: "Sanjana & Kabir",
    role: "HAPPY COUPLE"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 px-6 md:px-12 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-4">
          <div className="mb-10">
            <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">
              Whispers of <br />
              <span className="italic text-brand-accent">Love</span>
            </h2>
            <div className="w-20 h-1.5 bg-brand-accent" />
          </div>
          <p className="text-white/50 text-lg leading-relaxed mb-10 font-light">
            What our clients say about their experience with Event Basket.
          </p>
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-brand-accent text-brand-accent" />
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="bg-white/5 p-10 rounded-2xl border border-white/10 hover:border-brand-accent/50 transition-all duration-500 group"
            >
              <p className="italic text-white/80 text-lg leading-relaxed mb-10 font-light">
                "{t.quote}"
              </p>
              <div>
                <div className="text-brand-accent text-sm font-bold tracking-[0.2em] uppercase mb-2">
                  {t.author}
                </div>
                <div className="text-white/30 text-[11px] tracking-[0.2em] uppercase font-bold">
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
