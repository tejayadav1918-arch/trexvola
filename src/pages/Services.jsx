import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { services } from '../data/services';
import { images } from '../data/images';

export default function Services() {
  return (
    <>
      <SEO
        title="Freight Forwarding Services | TREXVOLA CARGO"
        description="Air freight, sea freight, road transport, customs clearance assistance, warehousing, door-to-door cargo and import/export documentation support from TREXVOLA CARGO in Hyderabad."
        keywords="air freight forwarding, sea freight forwarding, road transport trucking, customs clearance assistance, warehousing distribution, door-to-door cargo, export documentation"
      />

      <Hero
        image={images.heroContact}
        imageAlt="Freight cargo organised inside a warehouse, ready for dispatch"
        eyebrow="Our Services"
        title="Freight Forwarding & Logistics Services"
        text="Explore our range of freight and logistics services, designed to support cargo movement by air, sea and road, along with documentation and shipment coordination."
      />

      {/* Quick jump links */}
      <nav aria-label="Services quick links" className="border-b border-slate-200 bg-white">
        <div className="container-x flex gap-2 overflow-x-auto py-3">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border border-slate-200 px-4 text-xs font-semibold text-navy transition-colors hover:border-brand-orange hover:text-brand-orange"
            >
              <s.icon className="h-4 w-4" aria-hidden="true" />
              {s.footerLabel}
            </a>
          ))}
        </div>
      </nav>

      {services.map((s, i) => {
        const reverse = i % 2 === 1;
        const Icon = s.icon;

        return (
          <section
            key={s.id}
            id={s.id}
            className={`scroll-mt-24 py-16 sm:py-20 ${i % 2 === 0 ? 'bg-white' : 'bg-surface'}`}
            aria-labelledby={`${s.id}-title`}
          >
            <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal
                variant={reverse ? 'right' : 'left'}
                className={reverse ? 'lg:order-2' : ''}
              >
                <div className="group relative overflow-hidden rounded-lg shadow-card">
                  <SmartImage
                    zoom
                    src={s.image}
                    alt={s.imageAlt}
                    className="aspect-[4/3] w-full"
                  />

                  <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-md bg-brand-orange text-white shadow-soft">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
              </Reveal>

              <Reveal
                variant={reverse ? 'left' : 'right'}
                className={reverse ? 'lg:order-1' : ''}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
                  Service {String(i + 1).padStart(2, '0')}
                </p>

                <h2
                  id={`${s.id}-title`}
                  className="mt-2 text-2xl font-bold text-navy-deep sm:text-3xl"
                >
                  {s.title}
                </h2>

                <span
                  className="mt-4 block h-1 w-14 rounded bg-brand-orange"
                  aria-hidden="true"
                />

                <p className="mt-5 leading-relaxed text-slate-600">
                  {s.description}
                </p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-navy-deep">
                      Key Features
                    </h3>

                    <ul className="space-y-2">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="flex gap-2 text-sm text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                            aria-hidden="true"
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-navy-deep">
                      Benefits
                    </h3>

                    <ul className="space-y-2">
                      {s.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex gap-2 text-sm text-slate-700"
                        >
                          <Sparkles
                            className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {s.id === 'customs-clearance' && (
                  <p className="mt-5 rounded border-l-4 border-navy bg-white p-3 text-xs text-slate-600">
                    We provide coordination and documentation assistance and
                    work with relevant customs professionals where required.
                  </p>
                )}

                <Link
                  to={`/contact?service=${s.id}`}
                  className="btn-primary mt-7"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </section>
        );
      })}

      <CTASection
        title="Not Sure Which Service You Need?"
        text="Share your cargo details and shipment requirements with us. Our team will help you understand the available service options for your needs."
        primary={{ label: 'Get a Quote', to: '/contact' }}
      />
    </>
  );
}