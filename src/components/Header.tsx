import { useState, useEffect } from 'react';
import { cn } from '../utils/cn';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 md:px-12",
        isScrolled ? "bg-brand-dark/95 backdrop-blur-sm shadow-lg py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-primary flex items-center justify-center rounded-sm">
            <span className="text-white font-bold text-xl">EB</span>
          </div>
          <span className="text-white font-serif text-xl tracking-wider font-bold">EVENT BASKET</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {['HOME', 'ABOUT', 'EVENTS', 'TESTIMONIALS', 'CONTACT'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-white/80 hover:text-brand-accent transition-colors text-xs tracking-widest font-medium"
            >
              {item}
            </a>
          ))}
          <button className="bg-brand-primary hover:bg-brand-primary/90 text-white px-6 py-2 rounded-full text-xs tracking-widest font-medium transition-all">
            ENQUIRE NOW
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
