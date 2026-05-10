import { useEffect, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { useParallax } from '../hooks/useScrollReveal';

export default function HeroCollage() {
  const { heroHeadline, heroSubline, heroImages, heroStats, brandClaim } = siteContent;
  const [isRevealed, setIsRevealed] = useState(false);
  const parallaxRef1 = useParallax(0.04);
  const parallaxRef2 = useParallax(-0.02);

  useEffect(() => {
    const timer = setTimeout(() => setIsRevealed(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen bg-warm-ivory flex flex-col justify-center overflow-hidden">
      <div className={`relative z-10 px-6 md:px-10 lg:px-20 transition-all duration-1000 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Editorial Brand Label */}
        <div className="mb-8 overflow-hidden">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-matte-gold font-medium block">
            Berlin Architecture — Est. 1991
          </span>
        </div>

        {/* Main Headline - High Contrast & Clean */}
        <div className="max-w-7xl">
          {heroHeadline.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <h1 
                className={`font-display text-[15vw] md:text-[12vw] lg:text-[10vw] leading-[0.85] tracking-tight italic text-deep-black transition-transform duration-[1.5s] ease-luxe`}
                style={{ transitionDelay: `${i * 0.15}s`, transform: isRevealed ? 'translateY(0)' : 'translateY(100%)' }}
              >
                {line}
              </h1>
            </div>
          ))}
        </div>

        {/* Subline - Generous Leading */}
        <div className="mt-12 md:mt-16 max-w-xl overflow-hidden">
          <p className={`font-sans text-base md:text-lg leading-relaxed text-charcoal font-light transition-all duration-[1.2s] ease-luxe delay-500 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {heroSubline}
          </p>
        </div>

        {/* Stats - Clean & Robust */}
        <div className={`mt-12 flex gap-16 md:gap-24 transition-opacity duration-1000 delay-700 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}>
          {heroStats.map((stat, i) => (
            <div key={i} className="group">
              <span className="font-display text-3xl md:text-4xl italic text-deep-black block">{stat.value}</span>
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-soft-grey mt-2 block group-hover:text-matte-gold transition-colors duration-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Image Collage - Floating & Curated */}
      <div 
        ref={parallaxRef1}
        className={`absolute top-[10%] right-[5%] w-[35%] md:w-[28%] aspect-[3/4] z-0 overflow-hidden bg-light-taupe shadow-2xl transition-all duration-[1.8s] ease-luxe ${isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
      >
        <img src={heroImages[0].src} alt={heroImages[0].alt} className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000" />
      </div>

      <div 
        ref={parallaxRef2}
        className={`absolute bottom-[10%] left-[45%] w-[20%] md:w-[15%] aspect-square z-20 overflow-hidden bg-charcoal shadow-xl transition-all duration-[1.5s] ease-luxe delay-300 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
      >
        <img src={heroImages[2].src} alt={heroImages[2].alt} className="w-full h-full object-cover opacity-80" />
      </div>

      {/* Decorative Brand Claim Line */}
      <div className={`absolute bottom-12 left-6 md:left-10 flex items-center gap-6 transition-opacity duration-1000 delay-1000 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-12 h-px bg-matte-gold/40"></div>
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-soft-grey italic">{brandClaim}</span>
      </div>

      {/* Scroll Hint */}
      <div className={`absolute bottom-12 right-10 transition-opacity duration-1000 delay-1000 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex flex-col items-center gap-4">
          <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-soft-grey [writing-mode:vertical-lr]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-matte-gold to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
