import { siteContent } from '../data/siteContent';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

function ProjectDetailSection({ project, index }: { project: typeof siteContent.projects[0]; index: number }) {
  const { ref: introRef, isRevealed: introRevealed } = useScrollReveal(0.15);
  const { ref: imgRef1, isRevealed: img1Revealed } = useScrollReveal(0.1);
  const { ref: imgRef2, isRevealed: img2Revealed } = useScrollReveal(0.1);
  const { ref: textRef, isRevealed: textRevealed } = useScrollReveal(0.2);
  const { ref: detailsRef, isRevealed: detailsRevealed } = useScrollReveal(0.2);
  const parallaxImg = useParallax(0.04);

  const isEven = index % 2 === 0;

  return (
    <div className={`${isEven ? 'bg-near-black' : 'bg-charcoal'}`}>
      {/* Intro */}
      <div ref={introRef} className="px-6 md:px-10 lg:px-16 py-20 md:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div
              className="flex items-center gap-4 mb-6"
              style={{
                opacity: introRevealed ? 1 : 0,
                transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="font-sans text-[9px] tracking-[0.3em] text-matte-gold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="w-8 h-px bg-matte-gold/30" />
              <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-soft-grey">
                {project.category}
              </span>
            </div>

            <h2
              className="font-display text-[11vw] md:text-[7vw] lg:text-[5.5vw] leading-[0.9] tracking-[-0.02em] italic text-pure-white"
              style={{
                opacity: introRevealed ? 1 : 0,
                clipPath: introRevealed ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
                transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
              }}
            >
              {project.subtitle.split('\n').map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-4">
            <div
              style={{
                opacity: introRevealed ? 1 : 0,
                transform: introRevealed ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
              }}
            >
              <p className="font-sans text-[9px] tracking-[0.15em] uppercase text-soft-grey mb-1">
                {project.location}
              </p>
              <p className="font-sans text-[9px] tracking-[0.15em] uppercase text-soft-grey">
                {project.year}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width image */}
      <div ref={imgRef1} className="relative overflow-hidden">
        <div
          className="aspect-[16/9] md:aspect-[21/9]"
          style={{
            opacity: img1Revealed ? 1 : 0,
            clipPath: img1Revealed ? 'inset(0 0 0 0)' : 'inset(5% 5% 5% 5%)',
            transform: img1Revealed ? 'scale(1)' : 'scale(1.04)',
            transition: 'all 1.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Description & details */}
      <div className="px-6 md:px-10 lg:px-16 py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div ref={textRef} className="lg:col-span-6 lg:col-start-1">
            <p
              className="font-sans text-[14px] md:text-base leading-[1.85] text-pale-grey/75 font-light"
              style={{
                opacity: textRevealed ? 1 : 0,
                transform: textRevealed ? 'translateY(0)' : 'translateY(24px)',
                transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {project.description}
            </p>
          </div>

          <div ref={detailsRef} className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-3">
              {Object.entries(project.details).map(([key, value], i) => {
                const labels: Record<string, string> = {
                  area: 'Umfang',
                  client: 'Bauherr',
                  status: 'Status',
                  scope: 'Leistung',
                  typology: 'Typologie',
                };
                return (
                  <div
                    key={key}
                    className="flex justify-between items-baseline py-2.5 border-b border-pure-white/5"
                    style={{
                      opacity: detailsRevealed ? 1 : 0,
                      transform: detailsRevealed ? 'translateY(0)' : 'translateY(16px)',
                      transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
                    }}
                  >
                    <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-soft-grey">
                      {labels[key] || key}
                    </span>
                    <span className="font-sans text-[10px] tracking-[0.03em] text-pale-grey/60 text-right max-w-[55%]">
                      {value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Secondary images */}
      <div className="px-6 md:px-10 lg:px-16 pb-16 md:pb-24">
        <div ref={imgRef2} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div className={`${isEven ? 'md:col-span-7' : 'md:col-span-5 md:col-start-1'} overflow-hidden`}>
            <div
              ref={parallaxImg}
              className="aspect-[4/3] overflow-hidden"
              style={{
                opacity: img2Revealed ? 1 : 0,
                clipPath: img2Revealed ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <img src={project.images[1]} alt={`${project.title} Detail`} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className={`${isEven ? 'md:col-span-4 md:col-start-9' : 'md:col-span-6 md:col-start-7'} overflow-hidden mt-8 md:mt-16`}>
            <div
              className="aspect-[3/4] overflow-hidden"
              style={{
                opacity: img2Revealed ? 1 : 0,
                clipPath: img2Revealed ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
                transition: 'all 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
              }}
            >
              <img src={project.images[2]} alt={`${project.title} Detail 2`} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetailTemplate() {
  const { projects } = siteContent;
  // Show 3 key projects as detailed case studies
  const featured = [projects[0], projects[2], projects[4]];

  return (
    <section>
      {featured.map((project, index) => (
        <ProjectDetailSection key={project.id} project={project} index={index} />
      ))}
    </section>
  );
}
