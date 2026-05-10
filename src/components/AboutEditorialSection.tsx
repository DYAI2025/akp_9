import { siteContent } from '../data/siteContent';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

function AboutBlock({ section, index }: { section: typeof siteContent.aboutSections[0]; index: number }) {
  const { ref, isRevealed } = useScrollReveal(0.15);
  const { ref: imgRevealRef, isRevealed: imgRevealed } = useScrollReveal(0.1);
  const parallaxRef = useParallax(0.03);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start py-16 md:py-24 lg:py-28">
      <div className={`${isEven ? 'lg:col-span-6 lg:col-start-1' : 'lg:col-span-6 lg:col-start-7'} ${!isEven && 'lg:order-2'}`}>
        <h3
          className="font-display text-[9vw] md:text-[4.5vw] lg:text-[3.5vw] leading-[0.92] tracking-[-0.01em] italic text-deep-black mb-8 md:mb-10"
          style={{
            opacity: isRevealed ? 1 : 0,
            clipPath: isRevealed ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
            transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {section.headline.split('\n').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h3>

        <p
          className="font-sans text-[13px] md:text-[14px] leading-[1.9] text-soft-grey font-light max-w-lg"
          style={{
            opacity: isRevealed ? 1 : 0,
            transform: isRevealed ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
          }}
        >
          {section.body}
        </p>

        <div
          className="mt-8 w-16 h-px bg-matte-gold/30"
          style={{
            transform: isRevealed ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left center',
            transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s',
          }}
        />
      </div>

      {section.image && (
        <div
          ref={imgRevealRef}
          className={`${isEven ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5 lg:col-start-1'} ${!isEven && 'lg:order-1'}`}
        >
          <div
            ref={parallaxRef}
            className={`${isEven ? 'aspect-[3/4]' : 'aspect-[4/5]'} overflow-hidden ${isEven ? 'mt-0 lg:mt-12' : 'mt-0 lg:-mt-4'}`}
            style={{
              opacity: imgRevealed ? 1 : 0,
              clipPath: imgRevealed ? 'inset(0 0 0 0)' : (isEven ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)'),
              transform: imgRevealed ? 'scale(1)' : 'scale(1.04)',
              transition: 'all 1.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            }}
          >
            <img src={section.image} alt={section.imageCaption || ''} className="w-full h-full object-cover" />
          </div>
          {section.imageCaption && (
            <p
              className="mt-3 font-sans text-[8px] tracking-[0.2em] uppercase text-soft-grey/60"
              style={{
                opacity: imgRevealed ? 1 : 0,
                transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s',
              }}
            >
              {section.imageCaption}
            </p>
          )}
        </div>
      )}

      {!section.image && (
        <div className={`${isEven ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5 lg:col-start-1'}`}>
          <div
            className="flex items-center gap-6 mt-4"
            style={{
              opacity: isRevealed ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s',
            }}
          >
            <div className="w-2 h-2 rounded-full border border-matte-gold/40" />
            <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-matte-gold/50">Seit 1991 · Berlin</span>
          </div>
        </div>
      )}
    </div>
  );
}

function PhilosophyPrinciples() {
  const { philosophyPrinciples } = siteContent;
  const { ref, isRevealed } = useScrollReveal(0.1);

  return (
    <div ref={ref} className="py-16 md:py-24 border-t border-deep-black/5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-6">
        {philosophyPrinciples.map((p, i) => (
          <div
            key={i}
            className="pr-6"
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s`,
            }}
          >
            <span className="font-sans text-[8px] tracking-[0.25em] uppercase text-matte-gold/50 block mb-3">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h4 className="font-display text-base italic text-deep-black mb-2 leading-tight">{p.title}</h4>
            <p className="font-sans text-[11px] leading-[1.7] text-soft-grey font-light">{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AboutEditorialSection() {
  const { aboutSections } = siteContent;
  const { ref: labelRef, isRevealed: labelRevealed } = useScrollReveal(0.2);

  return (
    <section id="buero" className="bg-warm-ivory px-6 md:px-10 lg:px-16 py-16 md:py-24">
      <div
        ref={labelRef}
        className="mb-4"
        style={{
          opacity: labelRevealed ? 1 : 0,
          transform: labelRevealed ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/60">
          Büro & Philosophie
        </span>
        <div className="mt-3 w-12 h-px bg-matte-gold/20" />
      </div>

      {aboutSections.map((section, index) => (
        <AboutBlock key={index} section={section} index={index} />
      ))}

      <PhilosophyPrinciples />
    </section>
  );
}
