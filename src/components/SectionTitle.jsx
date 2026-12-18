import Reveal from './Reveal';

export default function SectionTitle({ eyebrow, title, subtitle, align = 'center', light = false }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  return (
    <Reveal className={`mb-10 max-w-3xl sm:mb-14 ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-bold leading-tight sm:text-4xl ${light ? 'text-white' : 'text-navy-deep'}`}
      >
        {title}
      </h2>
      <span
        className={`mt-4 block h-1 w-14 rounded bg-brand-orange ${align === 'center' ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      {subtitle && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
