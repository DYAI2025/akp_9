import { useState } from 'react';
import { siteContent } from '../data/siteContent';

export default function Header() {
  const { brandDescriptor, brandLogo, navigationItems } = siteContent;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between px-6 md:px-10 lg:px-16 py-6 transition-all duration-500 bg-transparent">
        
        {/* Left: Refined Brand descriptor */}
        <div className="flex-1 overflow-hidden group">
          <a href="#" className="font-sans text-[10px] tracking-[0.3em] uppercase text-deep-black group-hover:text-matte-gold transition-colors duration-500 relative flex items-center gap-3">
            <span className="w-6 h-px bg-deep-black group-hover:bg-matte-gold transition-all duration-500"></span>
            <span className="mix-blend-difference text-pure-white">{brandDescriptor}</span>
          </a>
        </div>

        {/* Center: Monogram/Logo - Integrated smoothly */}
        <div className="flex-1 flex justify-center">
          <a href="#" className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center transition-transform duration-700 hover:scale-105">
            <img 
              src={brandLogo} 
              alt="AKP Logo" 
              className="w-full h-full object-contain mix-blend-difference brightness-200"
            />
          </a>
        </div>

        {/* Right: Minimalist Nav */}
        <div className="flex-1 flex justify-end">
          <nav className="hidden md:flex items-center gap-10">
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans text-[10px] tracking-[0.3em] uppercase text-pure-white mix-blend-difference nav-link"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 mix-blend-difference"
          >
            <span className={`w-6 h-px bg-pure-white transition-all duration-500 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-px bg-pure-white transition-all duration-500 ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-px bg-pure-white transition-all duration-500 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Full-Screen Minimal Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-near-black z-40 flex flex-col items-center justify-center p-10 animate-in fade-in duration-700">
          <div className="flex flex-col items-center gap-8">
            {navigationItems.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl italic text-white/40 hover:text-matte-gold transition-all duration-500 translate-y-4 opacity-0 animate-in slide-in-from-bottom fade-in fill-mode-forwards"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="absolute bottom-20 flex flex-col items-center gap-4">
             <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-white/20">Berlin / Germany</span>
             <div className="w-px h-12 bg-white/10"></div>
          </div>
        </div>
      )}
    </header>
  );
}
