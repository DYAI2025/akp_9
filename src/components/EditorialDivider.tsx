import { useScrollReveal } from '../hooks/useScrollReveal';

interface EditorialDividerProps {
  text?: string;
  variant?: 'light' | 'dark';
}

export default function EditorialDivider({ text, variant = 'light' }: EditorialDividerProps) {
  const { ref, isRevealed } = useScrollReveal(0.3);

  const bgColor = variant === 'dark' ? 'bg-deep-black' : 'bg-pure-white';
  const lineColor = variant === 'dark' ? 'bg-pure-white/5' : 'bg-deep-black/5';
  const textColor = variant === 'dark' ? 'text-pure-white/10' : 'text-deep-black/10';

  return (
    <div ref={ref} className={`${bgColor} py-16 md:py-24 lg:py-32 px-6 md:px-10 lg:px-16 overflow-hidden`}>
      <div
        className={`h-px ${lineColor}`}
        style={{
          transform: isRevealed ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'center center',
          transition: 'transform 2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      {text && (
        <div className="flex justify-center mt-8 md:mt-12">
          <span
            className={`font-display text-[6vw] md:text-[3vw] italic ${textColor}`}
            style={{
              opacity: isRevealed ? 1 : 0,
              transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}
          >
            {text}
          </span>
        </div>
      )}
    </div>
  );
}
