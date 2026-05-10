import { siteContent } from '../data/siteContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FooterCTA() {
  const { footerCta, footerNote, contactBlocks, socialLinks, brandMonogram, contactAddress } = siteContent;
  const { ref: ctaRef, isRevealed: ctaRevealed } = useScrollReveal(0.1);
  const { ref: contactRef, isRevealed: contactRevealed } = useScrollReveal(0.15);
  const { ref: bottomRef, isRevealed: bottomRevealed } = useScrollReveal(0.2);

  return (
    <footer id="kontakt" className="bg-warm-ivory">
      {/* Giant CTA */}
      <div ref={ctaRef} className="px-6 md:px-10 lg:px-16 pt-24 md:pt-36 lg:pt-48 pb-16 md:pb-28">
        <div className="max-w-5xl">
          {footerCta.map((line, i) => (
            <h2
              key={i}
              className="font-display text-[13vw] md:text-[9vw] lg:text-[7vw] leading-[0.88] tracking-[-0.03em] italic text-deep-black"
              style={{
                opacity: ctaRevealed ? 1 : 0,
                clipPath: ctaRevealed ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
                transition: `all 1.4s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.12}s`,
              }}
            >
              {line}
            </h2>
          ))}
        </div>

        {/* CTA link */}
        <div
          className="mt-10 md:mt-14"
          style={{
            opacity: ctaRevealed ? 1 : 0,
            transform: ctaRevealed ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.5s',
          }}
        >
          <a
            href={`mailto:${contactAddress.email}`}
            className="inline-flex items-center gap-4 group"
          >
            <span className="w-10 h-10 rounded-full border border-matte-gold/40 flex items-center justify-center group-hover:border-matte-gold transition-colors duration-700">
              <svg width="12" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M9 1l4 4m0 0l-4 4m4-4H1" stroke="currentColor" strokeWidth="0.75" className="text-matte-gold/60 group-hover:text-matte-gold transition-colors duration-500" />
              </svg>
            </span>
            <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-soft-grey group-hover:text-deep-black transition-colors duration-500">
              Erstgespräch vereinbaren
            </span>
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="px-6 md:px-10 lg:px-16">
        <div
          className="h-px bg-light-taupe"
          style={{
            transform: contactRevealed ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left center',
            transition: 'transform 1.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>

      {/* Contact blocks */}
      <div ref={contactRef} className="px-6 md:px-10 lg:px-16 py-14 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {contactBlocks.map((block, i) => (
            <div
              key={block.label}
              style={{
                opacity: contactRevealed ? 1 : 0,
                transform: contactRevealed ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
              }}
            >
              <span className="font-sans text-[8px] tracking-[0.25em] uppercase text-matte-gold/50 block mb-3">
                {block.label}
              </span>
              {block.lines.map((line, j) => (
                <p key={j} className="font-sans text-[10px] leading-[1.7] text-soft-grey">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Second divider */}
      <div className="px-6 md:px-10 lg:px-16">
        <div className="h-px bg-light-taupe" />
      </div>

      {/* Bottom bar */}
      <div ref={bottomRef} className="px-6 md:px-10 lg:px-16 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Links */}
          <div
            className="flex items-center gap-6"
            style={{
              opacity: bottomRevealed ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-[8px] tracking-[0.2em] uppercase text-soft-grey/50 hover:text-soft-grey transition-colors duration-500"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Monogram */}
          <div
            style={{
              opacity: bottomRevealed ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            }}
          >
            <span className="font-display text-base italic text-deep-black/25 tracking-[0.1em]">
              {brandMonogram}
            </span>
          </div>

          {/* Copyright */}
          <div
            style={{
              opacity: bottomRevealed ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          >
            <span className="font-sans text-[8px] tracking-[0.12em] text-soft-grey/40">
              {footerNote}
            </span>
          </div>
        </div>
      </div>

      <div className="h-6 md:h-10" />
    </footer>
  );
}
