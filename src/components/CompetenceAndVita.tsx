import { siteContent } from '../data/siteContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

function CompetenceClusters() {
  const { competenceClusters } = siteContent;
  const { ref, isRevealed } = useScrollReveal(0.1);

  return (
    <div ref={ref} className="py-16 md:py-24">
      <span
        className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/50 block mb-10"
        style={{
          opacity: isRevealed ? 1 : 0,
          transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Kompetenzschwerpunkte
      </span>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 md:gap-y-10">
        {competenceClusters.map((cluster, i) => (
          <div
            key={cluster.label}
            className="border-t border-deep-black/8 pt-5"
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(16px)',
              transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.07}s`,
            }}
          >
            <h4 className="font-display text-lg italic text-deep-black mb-2">{cluster.label}</h4>
            <p className="font-sans text-[11px] leading-[1.7] text-soft-grey font-light">{cluster.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function VitaTimeline() {
  const { vitaStations, vitaAwards } = siteContent;
  const { ref, isRevealed } = useScrollReveal(0.1);
  const { ref: awardsRef, isRevealed: awardsRevealed } = useScrollReveal(0.15);

  return (
    <div className="py-16 md:py-24 border-t border-deep-black/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Timeline */}
        <div ref={ref} className="lg:col-span-7">
          <span
            className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/50 block mb-10"
            style={{
              opacity: isRevealed ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            Vita · Hans-Gerhard Kauschke
          </span>

          <div className="space-y-0">
            {vitaStations.map((station, i) => (
              <div
                key={i}
                className="grid grid-cols-12 gap-4 py-4 border-t border-deep-black/5"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transform: isRevealed ? 'translateY(0)' : 'translateY(12px)',
                  transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.06}s`,
                }}
              >
                <div className="col-span-3 md:col-span-2">
                  <span className="font-sans text-[10px] tracking-[0.1em] text-matte-gold/60">{station.period}</span>
                </div>
                <div className="col-span-9 md:col-span-10">
                  <p className="font-display text-sm italic text-deep-black leading-tight">{station.role}</p>
                  <p className="font-sans text-[11px] leading-[1.6] text-soft-grey font-light mt-1">{station.description}</p>
                  <span className="font-sans text-[9px] tracking-[0.15em] uppercase text-soft-grey/50 mt-1 block">{station.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div ref={awardsRef} className="lg:col-span-4 lg:col-start-9">
          <span
            className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/50 block mb-10"
            style={{
              opacity: awardsRevealed ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            Auszeichnungen
          </span>

          <div className="space-y-4">
            {vitaAwards.map((award, i) => (
              <div
                key={i}
                className="flex items-start gap-3 py-3 border-t border-deep-black/5"
                style={{
                  opacity: awardsRevealed ? 1 : 0,
                  transform: awardsRevealed ? 'translateY(0)' : 'translateY(12px)',
                  transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full border border-matte-gold/30 mt-1 shrink-0" />
                <p className="font-sans text-[11px] leading-[1.6] text-soft-grey font-light">{award}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PublicationsCompact() {
  const { publications } = siteContent;
  const { ref, isRevealed } = useScrollReveal(0.1);

  // Group by category
  const categories = [...new Set(publications.map(p => p.category))];

  return (
    <div ref={ref} className="py-16 md:py-24 border-t border-deep-black/5">
      <span
        className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/50 block mb-10"
        style={{
          opacity: isRevealed ? 1 : 0,
          transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Veröffentlichungen · Auswahl
      </span>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, ci) => (
          <div
            key={cat}
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(16px)',
              transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${ci * 0.1}s`,
            }}
          >
            <h4 className="font-display text-base italic text-deep-black mb-4">{cat}</h4>
            <div className="space-y-3">
              {publications.filter(p => p.category === cat).slice(0, 3).map((pub, i) => (
                <div key={i} className="border-t border-deep-black/5 pt-3">
                  <p className="font-sans text-[10px] leading-[1.5] text-deep-black/70">{pub.title}</p>
                  <p className="font-sans text-[9px] text-soft-grey/60 mt-0.5">{pub.publication}, {pub.year}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamPartners() {
  const { teamPartnerCategories } = siteContent;
  const { ref, isRevealed } = useScrollReveal(0.1);

  return (
    <div ref={ref} className="py-16 md:py-24 border-t border-deep-black/5">
      <span
        className="font-sans text-[9px] tracking-[0.3em] uppercase text-matte-gold/50 block mb-3"
        style={{
          opacity: isRevealed ? 1 : 0,
          transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Planungsnetzwerk
      </span>
      <p
        className="font-sans text-[12px] leading-[1.7] text-soft-grey font-light max-w-lg mb-10"
        style={{
          opacity: isRevealed ? 1 : 0,
          transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
        }}
      >
        Komplexe Bauaufgaben werden mit eingespielten Fachpartnern aus Tragwerk, TGA, Brandschutz, Vermessung, Landschaft und Energieberatung gesteuert.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-5">
        {teamPartnerCategories.map((cat, i) => (
          <div
            key={cat.category}
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? 'translateY(0)' : 'translateY(12px)',
              transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s`,
            }}
          >
            <h4 className="font-display text-sm italic text-deep-black mb-3">{cat.category}</h4>
            {cat.names.map((name, j) => (
              <p key={j} className="font-sans text-[10px] leading-[1.5] text-soft-grey/60 font-light">{name}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CompetenceAndVita() {
  const { ref: titleRef, isRevealed: titleRevealed } = useScrollReveal(0.2);

  return (
    <section className="bg-warm-ivory px-6 md:px-10 lg:px-16">
      <div
        ref={titleRef}
        className="pt-16 md:pt-24"
        style={{
          opacity: titleRevealed ? 1 : 0,
          transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <h2 className="font-display text-[8vw] md:text-[5vw] lg:text-[3.5vw] leading-[0.92] italic text-deep-black mb-6">
          Erfahrung,<br />Kompetenz, Netzwerk.
        </h2>
      </div>

      <CompetenceClusters />
      <VitaTimeline />
      <PublicationsCompact />
      <TeamPartners />
    </section>
  );
}
