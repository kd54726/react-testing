const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-24 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary flex items-center justify-center rounded-sm">
              <span className="text-white font-bold text-base">EB</span>
            </div>
            <span className="text-white font-serif text-2xl tracking-wider font-bold">EVENT BASKET</span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs font-light">
            The architect of your most cherished memories. Redefining Indian wedding luxury since 2012.
          </p>
        </div>
        
        <div>
          <h4 className="text-[11px] tracking-[0.3em] uppercase font-bold text-brand-accent mb-10">Quick Links</h4>
          <ul className="space-y-5">
            {['OUR STORY', 'PORTFOLIO', 'CLIENT VOWS', 'BOOK NOW'].map((item) => (
              <li key={item}>
                <a href="#" className="text-white/50 hover:text-brand-accent text-xs tracking-[0.2em] transition-colors font-bold">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-[11px] tracking-[0.3em] uppercase font-bold text-brand-accent mb-10">Offices</h4>
          <ul className="space-y-5">
            {['NEW DELHI', 'JAIPUR', 'UDAIPUR', 'MUMBAI'].map((item) => (
              <li key={item} className="text-white/50 text-xs tracking-[0.2em] font-bold">
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-[11px] tracking-[0.3em] uppercase font-bold text-brand-accent mb-10">Join Our World</h4>
          <p className="text-white/40 text-sm mb-8 font-light">Sign up for wedding trends & inspiration.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm outline-none focus:border-brand-accent transition-colors rounded-sm"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-accent hover:text-white transition-colors">
              <span className="text-xl font-bold">→</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-[11px] tracking-[0.2em] text-white/20 uppercase font-bold">
          © 2026 EVENT BASKET. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-10">
          <a href="#" className="text-[11px] tracking-[0.2em] text-white/20 hover:text-white uppercase transition-colors font-bold">Privacy Policy</a>
          <a href="#" className="text-[11px] tracking-[0.2em] text-white/20 hover:text-white uppercase transition-colors font-bold">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
