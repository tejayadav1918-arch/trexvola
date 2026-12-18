import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function CTASection({
  title,
  text,
  primary = { label: 'Get a Quote', to: '/contact' },
  secondary,
}) {
  return (
    <section className="relative overflow-hidden bg-navy py-16 sm:py-20">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-orange/10" aria-hidden="true" />
      <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-white/5" aria-hidden="true" />
      <Reveal className="container-x relative text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        {text && <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">{text}</p>}
        <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <Link to={primary.to} className="btn-primary">
            {primary.label}
          </Link>
          {secondary && (
            <Link to={secondary.to} className="btn-outline">
              {secondary.label}
            </Link>
          )}
        </div>
      </Reveal>
    </section>
  );
}
