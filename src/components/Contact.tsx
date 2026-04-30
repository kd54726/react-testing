import { Phone, Mail, MapPin, Send, MessageCircle, Share2 } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
            Let's Begin Your <br />
            <span className="italic text-brand-accent">Ever After</span>
          </h2>
          <p className="text-[#4a5565] text-sm leading-relaxed mb-12 font-light">
            Start your planning journey with a complimentary consultation. Fill 
            out the form and our senior planner will get back to you within 24 
            hours.
          </p>
          
          <div className="space-y-8 mb-12">
            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="text-[10px] tracking-widest uppercase text-muted font-bold mb-1">Call Us</div>
                <div className="text-primary font-medium">+91 98765 43210</div>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="text-[10px] tracking-widest uppercase text-muted font-bold mb-1">Email Us</div>
                <div className="text-primary font-medium">hello@eventbasket.com</div>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="text-[10px] tracking-widest uppercase text-muted font-bold mb-1">Visit Us</div>
                <div className="text-primary font-medium">102, Royal Residency, Vasant Kunj, New Delhi</div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            {[MessageCircle, Share2, Send].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-muted hover:bg-accent hover:text-white hover:border-accent transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        
        <div className="bg-brand-cream p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-brand-primary/10">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-muted">Full Name</label>
                <input type="text" className="w-full border-b border-brand-primary/20 py-2 focus:border-brand-accent outline-none transition-colors text-sm bg-transparent" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-muted">Email Address</label>
                <input type="email" className="w-full border-b border-brand-primary/20 py-2 focus:border-brand-accent outline-none transition-colors text-sm bg-transparent" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-muted">Event Date (Approx)</label>
                <input type="date" className="w-full border-b border-gray-200 py-2 focus:border-accent outline-none transition-colors text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-muted">Estimated Guest Count</label>
                <select className="w-full border-b border-gray-200 py-2 focus:border-accent outline-none transition-colors text-sm bg-transparent">
                  <option>Under 100</option>
                  <option>100 - 300</option>
                  <option>300 - 500</option>
                  <option>500+</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] tracking-widest uppercase font-bold text-muted">Tell us about your dream wedding</label>
              <textarea rows={4} className="w-full border-b border-gray-200 py-2 focus:border-accent outline-none transition-colors text-sm resize-none" />
            </div>
            
            <button className="w-full bg-primary text-white py-4 text-[10px] tracking-[0.3em] font-bold uppercase hover:bg-primary/90 transition-colors rounded-sm shadow-lg shadow-primary/20">
              Schedule Vision Session
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
