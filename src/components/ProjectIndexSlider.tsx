import { useState } from 'react';
import { siteContent } from '../data/siteContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectIndexSlider() {
  const { projects } = siteContent;
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref: sectionRef, isRevealed } = useScrollReveal(0.1);

  const activeProject = projects[activeIndex];

  return (
    <section id="projekte" ref={sectionRef} className="relative bg-near-black min-h-screen py-32 flex flex-col justify-center overflow-hidden">
      <div className="relative z-10 px-6 md:px-10 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Project Navigation - Clean List */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-12 overflow-hidden">
            <span className={`font-sans text-[10px] tracking-[0.4em] uppercase text-matte-gold font-medium block transition-all duration-700 ${isRevealed ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
              Portfolio Archive
            </span>
          </div>

          <div className="space-y-2">
            {projects.slice(0, 6).map((project, index) => (
              <button
                key={project.id}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group block w-full text-left py-4 border-b border-white/5 transition-all duration-500 ${isRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-6">
                  <span className={`font-sans text-[11px] tracking-widest transition-colors duration-500 ${index === activeIndex ? 'text-matte-gold' : 'text-white/20'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className={`font-display text-3xl md:text-5xl italic transition-all duration-500 ${index === activeIndex ? 'text-white translate-x-2' : 'text-white/10 group-hover:text-white/40'}`}>
                    {project.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12">
            <a href="#kontakt" className="group flex items-center gap-4">
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-white/40 group-hover:text-matte-gold transition-colors duration-500">Alle Projekte ansehen</span>
              <div className="w-8 h-px bg-white/10 group-hover:w-16 group-hover:bg-matte-gold transition-all duration-700"></div>
            </a>
          </div>
        </div>

        {/* Project Stage - Large Resonant Imagery */}
        <div className="lg:col-span-7 relative group">
          <div className={`relative aspect-[16/10] overflow-hidden bg-charcoal transition-all duration-1000 ${isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}>
            {projects.slice(0, 6).map((project, index) => (
              <div
                key={project.id}
                className={`absolute inset-0 transition-all duration-1000 ease-luxe ${index === activeIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
              >
                <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/60 to-transparent"></div>
              </div>
            ))}

            {/* In-Image Project Meta */}
            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
              <div className="overflow-hidden">
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-matte-gold mb-2">Details</p>
                <h4 className="font-display text-2xl md:text-3xl italic text-white leading-tight">
                  {activeProject.subtitle.split('\n').map((line, i) => (
                    <span key={i} className="block">{line}</span>
                  ))}
                </h4>
              </div>
              <div className="text-right">
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-white/40">{activeProject.location}</p>
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-white/40">{activeProject.year}</p>
              </div>
            </div>
          </div>
          
          {/* Subtle Frame Decoration */}
          <div className="absolute -inset-4 border border-white/5 pointer-events-none group-hover:border-matte-gold/20 transition-colors duration-1000"></div>
        </div>
      </div>

      {/* Background Typography - Massive & Abstract */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <span className="font-display text-[30vw] italic text-white/[0.02] select-none transition-all duration-1000">
          {activeProject.title.charAt(0)}
        </span>
      </div>
    </section>
  );
}
