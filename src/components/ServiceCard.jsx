import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

/** Compact preview card used on the home page. */
export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  return (
    <Reveal delay={(index % 4) * 0.07} className="h-full">
      <article className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/50 hover:shadow-card">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-navy text-brand-orange transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-bold text-navy-deep">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{service.short}</p>
        <Link
          to={`/services#${service.id}`}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-orange transition-all hover:gap-3"
        >
          Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </article>
    </Reveal>
  );
}
