import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageSquare,
  Route as RouteIcon,
  Package,
  Truck,
  FileCheck2,
  Handshake,
  Layers,
  Quote,
  ShieldCheck,
  Users,
} from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { images } from '../data/images';

/*
 * EDITABLE PLACEHOLDERS
 * These figures are illustrative design placeholders, NOT verified company
 * achievements. Replace with verified numbers before publishing, then set
 * ILLUSTRATIVE_STATS = false to remove the illustrative labels.
 */
const ILLUSTRATIVE_STATS = true;

const stats = [
  { value: '500+', label: 'Shipments' },
  { value: '50+', label: 'Cities' },
  { value: '24/7', label: 'Support' },
  { value: '100%', label: 'Safe Delivery' },
];

const whyItems = [
  {
    icon: Users,
    title: 'Customer-Focused Logistics',
    text: 'Solutions shaped around your cargo and timeline.',
  },
  {
    icon: Layers,
    title: 'Efficient Cargo Coordination',
    text: 'Organised planning across modes and parties.',
  },
  {
    icon: RouteIcon,
    title: 'Flexible Freight Solutions',
    text: 'Options that adapt to volume, route and budget.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    text: 'Clear updates so you always know the status.',
  },
  {
    icon: FileCheck2,
    title: 'Professional Documentation Support',
    text: 'Help keeping shipment paperwork in order.',
  },
  {
    icon: Truck,
    title: 'Reliable Transportation Network',
    text: 'Coordination through suitable transport arrangements.',
  },
];

const steps = [
  {
    n: '01',
    icon: Package,
    title: 'Share Your Requirement',
    text: 'Customers provide cargo details, origin, destination, and transportation requirements.',
  },
  {
    n: '02',
    icon: Handshake,
    title: 'Get a Freight Solution',
    text: 'The logistics team reviews the requirements and provides a suitable shipping proposal.',
  },
  {
    n: '03',
    icon: Layers,
    title: 'Cargo Coordination',
    text: 'Transportation, documentation, and shipment coordination are arranged.',
  },
  {
    n: '04',
    icon: ShieldCheck,
    title: 'Delivery Coordination',
    text: 'The shipment is coordinated toward its destination with customer communication.',
  },
];

export default function Home() {
  return (
    <>
      <SEO
        title="TREXVOLA CARGO | Freight Forwarding & Logistics Services"
        description="Discover TREXVOLA CARGO and explore freight forwarding, air and sea cargo, road transportation, customs assistance, warehousing and documentation support."
        keywords="Trexvola Cargo, freight forwarding, logistics services, air freight, sea freight, road transport, customs clearance assistance, warehousing, cargo transportation"
      />

      {/* 1. Hero */}
      <Hero
        size="lg"
        image={images.hero}
        imageAlt="Container ship loaded with cargo at sea"
        eyebrow="Your Cargo. Our Commitment."
        title={
          <>
            Global Logistics,{' '}
            <span className="text-brand-orange">
              Delivered With Trust.
            </span>
          </>
        }
        text="Connecting businesses to opportunities through freight forwarding and logistics solutions. We focus on cargo movement, transportation coordination and organised shipment processes to support different business requirements."
      >
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Link to="/contact" className="btn-primary">
            Get a Quote
          </Link>
          <Link to="/services" className="btn-outline">
            Explore Our Services
          </Link>
        </div>
      </Hero>

      {/* 2. Introduction */}
      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
              About the company
            </p>

            <h2 className="text-3xl font-bold leading-tight text-navy-deep sm:text-4xl">
              Moving Cargo. Connecting Businesses.
            </h2>

            <span
              className="mt-4 block h-1 w-14 rounded bg-brand-orange"
              aria-hidden="true"
            />

            <p className="mt-6 leading-relaxed text-slate-600">
              TREXVOLA CARGO PRIVATE LIMITED focuses on freight forwarding,
              coordinated cargo transportation and logistics support. We help
              businesses plan shipments, organise documentation and stay
              informed while their cargo moves.
            </p>

            <p className="mt-4 leading-relaxed text-slate-600">
              From air and ocean freight to road transport and warehousing,
              our approach is to understand transportation requirements,
              explore suitable solutions and maintain clear communication
              throughout the shipment process.
            </p>

            <Link to="/about" className="btn-primary mt-8">
              Discover Our Company
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal variant="right">
            <div className="group relative overflow-hidden rounded-lg shadow-card">
              <SmartImage
                zoom
                src={images.intro}
                alt="Warehouse operations with palletised cargo"
                className="aspect-[4/3] w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Statistics */}
      <section
        className="bg-navy-deep py-14 sm:py-16"
        aria-label="Key statistics"
      >
        <div className="container-x">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="rounded-lg border border-white/10 bg-white/5 p-5 text-center sm:p-7">
                  <p className="font-display text-3xl font-extrabold text-brand-orange sm:text-5xl">
                    {s.value}
                  </p>

                  <p className="mt-2 text-sm font-medium text-white sm:text-base">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {ILLUSTRATIVE_STATS && (
            <p className="mt-6 text-center text-xs text-slate-400">
              Figures shown are illustrative placeholders and not verified
              company achievements.
            </p>
          )}
        </div>
      </section>

      {/* 4. Services */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <SectionTitle
            eyebrow="What we do"
            title="Complete Logistics Solutions"
            subtitle="Explore services covering air, sea and road cargo, customs support, storage and documentation."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}

            <Reveal delay={0.2} className="h-full">
              <Link
                to="/services"
                className="flex h-full min-h-[220px] flex-col items-start justify-center rounded-lg bg-navy p-6 text-white shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card"
              >
                <h3 className="text-lg font-bold">
                  Need something specific?
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                  See detailed features and benefits for every service.
                </p>

                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange">
                  View all services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Why choose us */}
      <section className="section-pad">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left" className="order-2 lg:order-1">
            <div className="group relative overflow-hidden rounded-lg shadow-card">
              <SmartImage
                zoom
                src={images.why}
                alt="Freight trucks lined up for road transportation"
                className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[4/5]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />

              <p className="absolute bottom-5 left-5 right-5 font-display text-lg font-bold text-white">
                Your Cargo. Our Commitment.
              </p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionTitle
              align="left"
              eyebrow="Why Trexvola"
              title="Why Choose Trexvola Cargo"
            />

            <ul className="grid gap-5 sm:grid-cols-2">
              {whyItems.map((w, i) => (
                <Reveal as="li" key={w.title} delay={i * 0.06}>
                  <div className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy text-brand-orange">
                      <w.icon
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </span>

                    <div>
                      <h3 className="font-bold text-navy-deep">
                        {w.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-600">
                        {w.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. How it works */}
      <section className="section-pad bg-navy-deep">
        <div className="container-x">
          <SectionTitle
            light
            eyebrow="Simple process"
            title="How It Works"
            subtitle="Four straightforward steps from first enquiry to coordinated delivery."
          />

          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div
              className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-white/15 lg:block"
              aria-hidden="true"
            />

            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 0.1}>
                <div className="relative h-full rounded-lg border border-white/10 bg-navy p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-orange text-white">
                      <s.icon
                        className="h-6 w-6"
                        aria-hidden="true"
                      />
                    </span>

                    <span className="font-display text-4xl font-extrabold text-white/15">
                      {s.n}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {s.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Industries */}
      <section className="section-pad">
        <div className="container-x">
          <SectionTitle
            eyebrow="Sectors"
            title="Industries We Serve"
            subtitle="Different industries have different cargo needs. We plan with those needs in mind."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {industries.map((ind, i) => (
              <Reveal
                key={ind.name}
                delay={(i % 3) * 0.08}
                className={`lg:col-span-2 ${
                  i >= 3 ? 'lg:col-span-3' : ''
                }`}
              >
                <article className="group relative h-72 overflow-hidden rounded-lg shadow-soft">
                  <SmartImage
                    zoom
                    src={ind.image}
                    alt={ind.alt}
                    className="absolute inset-0 h-full w-full"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-xl font-bold text-white">
                      {ind.shortName || ind.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-200">
                      {ind.short}
                    </p>
                  </div>

                  <span
                    className="absolute left-0 top-0 h-1 w-0 bg-brand-orange transition-all duration-500 group-hover:w-full"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials (sample placeholders) */}

      {/* 9. CTA */}
      <CTASection
        title="Ready to Move Your Cargo?"
        text="Let us help you find the right logistics solution for your business."
        primary={{ label: 'Request a Quote', to: '/contact' }}
        secondary={{ label: 'Contact Our Team', to: '/contact' }}
      />
    </>
  );
}