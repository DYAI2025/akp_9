import { siteContent } from '../data/siteContent';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

function ProcessBlock({ step, index, total }: { step: typeof siteContent.processSteps[0]; index: number; total: number }) {
  const { ref, isRevealed } = useScrollReveal(0.15);
  const { ref: imgRef, isRevealed: imgRevealed } = useScrollReveal(0.1);
  const parallaxRef = useParallax(0.03);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="relative">
      <div
        className="h-px bg-pure-white/5"
        style={{
          transform: isRevealed ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left center',
          transition: 'transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      <div className="py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className={`${isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:col-start-2'}`}>
            <div className="flex items-baseline gap-5 mb-5">
              <span
                className="font-sans text-[9px] tracking-[0.3em] text-matte-gold/50"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {step.number}
              </span>
              <span
                className="font-sans text-[8px] tracking-[0.2em] uppercase text-pure-white/20"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
                }}
              >
                {step.number}/{String(total).padStart(2, '0')}
              </span>
            </div>

            <h3
              className="font-display text-[7vw] md:text-[3.5vw] lg:text-[3vw] leading-[0.95] tracking-[-0.01em] italic text-pure-white mb-5 md:mb-6"
              style={{
                opacity: isRevealed ? 1 : 0,
                clipPath: isRevealed ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
                transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.15s',
              }}
            >
              {step.title}
            </h3>

            <p
              className="font-sans text-[12px] leading-[1.85] text-pale-grey/45 font-light max-w-sm"
              style={{
                opacity: isRevealed ? 1 : 0,
                transform: isRevealed ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
              }}
            >
              {step.description}
            </p>
          </div>

          {step.image && (
            <div
              ref={imgRef}
              className="lg:col-span-5 lg:col-start-8"
            >
              <div
                ref={parallaxRef}
                className={`${isEven ? 'aspect-[3/2]' : 'aspect-[4/5]'} overflow-hidden ${isEven ? 'lg:mt-6' : 'lg:-mt-4'}`}
                style={{
                  opacity: imgRevealed ? 1 : 0,
                  clipPath: imgRevealed ? 'inset(0 0 0 0)' : 'inset(8% 8% 8% 8%)',
                  transform: imgRevealed ? 'scale(1)' : 'scale(1.04)',
                  transition: 'all 1.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
                }}
              >
                <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ServiceColumns() {
  const { services } = siteContent;
  const { ref, isRevealed } = useScrollReveal(0.1);

  return (
    <div ref={ref} className="mt-8 pt-12 md:pt-16 border-t border-pure-white/5">
      <span
        className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/40 block mb-10"
        style={{
          opacity: isRevealed ? 1 : 0,
          transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Leistungsübersicht
      </span>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
        {services.map((service, i) => (
          <div
            key={service.title}
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
            }}
          >
            <h4 className="font-display text-lg italic text-pure-white mb-4">{service.title}</h4>
            <ul className="space-y-2">
              {service.items.map((item, j) => (
                <li key={j} className="font-sans text-[11px] leading-[1.5] text-pale-grey/40 font-light flex items-start gap-2">
                  <span className="w-1 h-px bg-matte-gold/30 mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProcessNarrative() {
  const { processSteps } = siteContent;
  const { ref: labelRef, isRevealed: labelRevealed } = useScrollReveal(0.2);

  return (
    <section id="leistungen" className="bg-deep-black px-6 md:px-10 lg:px-16 py-20 md:py-28 lg:py-36">
      <div
        ref={labelRef}
        className="mb-12 md:mb-18"
        style={{
          opacity: labelRevealed ? 1 : 0,
          transform: labelRevealed ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/60">
          Leistungen & Prozess
        </span>
        <div className="mt-3 w-12 h-px bg-matte-gold/20" />
      </div>

      <div className="mb-14 md:mb-20">
        <h2
          className="font-display text-[10vw] md:text-[6vw] lg:text-[4.5vw] leading-[0.92] tracking-[-0.02em] italic text-pure-white/90"
          style={{
            opacity: labelRevealed ? 1 : 0,
            clipPath: labelRevealed ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
            transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >
          Vom Entwurf bis<br />zur Schlüsselübergabe.
        </h2>
      </div>

      {processSteps.map((step, index) => (
        <ProcessBlock key={step.number} step={step} index={index} total={processSteps.length} />
      ))}

      <div className="h-px bg-pure-white/5 mt-4" />

      <ServiceColumns />
    </section>
  );
}
