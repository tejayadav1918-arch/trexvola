import {
  MapPin,
  Globe2,
  Flag,
  Layers,
  Lock,
  Route as RouteIcon,
  MessageSquare,
  HeartHandshake,
  FileCheck2,
  Inbox,
  ClipboardList,
  Map,
  FileText,
  Truck,
  PackageCheck,
} from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { industries } from '../data/industries';
import { images } from '../data/images';

const coverage = [
  {
    icon: MapPin,
    title: 'Domestic Coverage',
    text: 'Cargo transportation coordination across different cities through suitable transportation and logistics arrangements.',
  },
  {
    icon: Flag,
    title: 'Pan India',
    text: 'Domestic freight transportation coordination through road, rail and other suitable transport arrangements.',
  },
  {
    icon: Globe2,
    title: 'International',
    text: 'International freight forwarding coordination through relevant air and ocean shipping networks and logistics partners, subject to route and service availability.',
  },
];

const features = [
  {
    icon: Layers,
    title: 'Efficient Coordination',
    text: 'Planning that brings transport, documentation and timing together.',
  },
  {
    icon: Lock,
    title: 'Secure Cargo Handling',
    text: 'Attention to handling and packaging requirements for your goods.',
  },
  {
    icon: RouteIcon,
    title: 'Flexible Freight Solutions',
    text: 'Options that adapt to your cargo, route and schedule.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    text: 'Clear updates so you know what is happening with your shipment.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Support',
    text: 'A team that listens first and responds to your requirement.',
  },
  {
    icon: FileCheck2,
    title: 'Documentation Assistance',
    text: 'Help organising the paperwork a shipment typically needs.',
  },
];

const process = [
  {
    icon: Inbox,
    title: 'Enquiry Received',
    text: 'You share your cargo, origin and destination.',
  },
  {
    icon: ClipboardList,
    title: 'Requirement Assessment',
    text: 'We review cargo type, volume, urgency and constraints.',
  },
  {
    icon: Map,
    title: 'Freight Planning',
    text: 'We propose a suitable mode, route and arrangement.',
  },
  {
    icon: FileText,
    title: 'Documentation Coordination',
    text: 'Required shipment documents are coordinated and checked.',
  },
  {
    icon: Truck,
    title: 'Cargo Movement',
    text: 'Transportation is arranged and the shipment is moved.',
  },
  {
    icon: PackageCheck,
    title: 'Delivery Coordination',
    text: 'We coordinate delivery and keep you informed.',
  },
];

const industryNeeds = {
  Pharmaceuticals:
    'Careful handling, accurate documentation and predictable timelines for sensitive healthcare goods.',
  'Textile & Garments':
    'Flexibility for seasonal peaks, varied packaging and delivery windows tied to retail cycles.',
  Electronics:
    'Secure packaging and handling for valuable, fragile goods, plus clear shipment records.',
  'E-commerce':
    'Dependable dispatch, distribution coordination and adaptability to changing order volumes.',
  Manufacturing:
    'Coordinated transport of raw materials, components, machinery and finished goods, often in heavier loads.',
};

export default function Network() {
  return (
    <>
      <SEO
        title="Our Logistics Network | TREXVOLA CARGO"
        description="Explore TREXVOLA CARGO's approach to domestic and international freight coordination, logistics planning, transportation and customer-focused support."
        keywords="logistics network, freight coordination India, international freight forwarding, Trexvola Cargo, logistics process"
      />

      <Hero
        image={images.heroNetwork}
        imageAlt="Cargo aircraft at an airport apron being loaded"
        eyebrow="Network / Why Choose Us"
        title="Your Logistics Partner. Beyond Boundaries."
        text="Connecting businesses through organised freight forwarding, cargo transportation and logistics coordination."
      />

      {/* Network */}
      <section className="section-pad">
        <div className="container-x">
          <SectionTitle
            eyebrow="Coverage"
            title="Our Network"
            subtitle="Domestic and international freight coordination, with arrangements made according to individual shipment requirements."
          />

          <div className="grid items-stretch gap-8 lg:grid-cols-5">
            <Reveal variant="left" className="lg:col-span-2">
              <MapVisual />
            </Reveal>

            <div className="grid gap-5 lg:col-span-3">
              {coverage.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.08} variant="right">
                  <div className="flex gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-navy text-brand-orange">
                      <c.icon className="h-6 w-6" aria-hidden="true" />
                    </span>

                    <div>
                      <h3 className="text-xl font-bold text-navy-deep">
                        {c.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {c.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}

              <p className="text-xs text-slate-500">
                Coverage is arranged per shipment and depends on route and
                service availability. No specific office locations or
                guaranteed coverage are implied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section-pad bg-navy-deep">
        <div className="container-x">
          <SectionTitle
            light
            eyebrow="Why Trexvola"
            title="Why Choose Trexvola Cargo"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal
                key={f.title}
                delay={(i % 3) * 0.08}
                className="h-full"
              >
                <div className="group h-full rounded-lg border border-white/10 bg-navy p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/60">
                  <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-orange text-white">
                    <f.icon className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-lg font-bold text-white">
                    {f.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="section-pad">
        <div className="container-x">
          <SectionTitle
            eyebrow="How we work"
            title="Our Logistics Process"
            subtitle="Six clear stages from first enquiry to coordinated delivery."
          />

          <ol className="relative mx-auto max-w-3xl">
            <span
              className="absolute bottom-2 left-6 top-2 w-0.5 bg-slate-200"
              aria-hidden="true"
            />

            {process.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={0.04}
                className="relative pb-8 pl-20 last:pb-0"
              >
                <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange text-white shadow-soft ring-4 ring-white">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
                  Step {i + 1}
                </p>

                <h3 className="text-lg font-bold text-navy-deep">
                  {p.title}
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  {p.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <SectionTitle
            eyebrow="Sectors"
            title="Industries We Serve"
            subtitle="Each industry brings its own logistics requirements."
          />

          <div className="space-y-6">
            {industries.map((ind, i) => (
              <Reveal
                key={ind.name}
                variant={i % 2 ? 'right' : 'left'}
              >
                <article className="group grid overflow-hidden rounded-lg bg-white shadow-soft md:grid-cols-5">
                  <div
                    className={`overflow-hidden md:col-span-2 ${
                      i % 2 ? 'md:order-2' : ''
                    }`}
                  >
                    <SmartImage
                      zoom
                      src={ind.image}
                      alt={ind.alt}
                      className="h-52 w-full md:h-full"
                    />
                  </div>

                  <div className="p-6 sm:p-8 md:col-span-3">
                    <h3 className="text-xl font-bold text-navy-deep">
                      {ind.name}
                    </h3>

                    <span className="mt-3 block h-1 w-10 rounded bg-brand-orange" aria-hidden="true" />

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {industryNeeds[ind.name]}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Let's Build a Better Logistics Connection."
        primary={{ label: 'Get a Quote', to: '/contact' }}
      />
    </>
  );
}

/** Stylised logistics network visual. Illustrative only. */
function MapVisual() {
  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg bg-gradient-to-br from-navy-deep to-navy p-6 shadow-card">
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full"
        role="img"
        aria-label="Stylised logistics network map with connecting routes"
      >
        <defs>
          <pattern
            id="dots"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="2"
              cy="2"
              r="1.2"
              fill="#ffffff"
              fillOpacity="0.12"
            />
          </pattern>
        </defs>

        <rect width="400" height="400" fill="url(#dots)" />

        {/* arcs */}
        <g
          fill="none"
          stroke="#F47B20"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        >
          <path d="M200 230 Q140 140 90 110" />
          <path d="M200 230 Q260 120 320 100" />
          <path d="M200 230 Q300 250 340 300" />
          <path d="M200 230 Q120 300 70 320" />
          <path d="M200 230 Q200 130 200 50" />
        </g>

        {[[90, 110], [320, 100], [340, 300], [70, 320], [200, 50]].map(
          ([x, y]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="5"
              fill="#ffffff"
              fillOpacity="0.85"
            />
          )
        )}

        <circle cx="200" cy="230" r="22" fill="#F47B20" fillOpacity="0.25" />
        <circle cx="200" cy="230" r="10" fill="#F47B20" />

        <text
          x="200"
          y="268"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontWeight="700"
        >
          Global Network
        </text>
      </svg>

      <p className="absolute bottom-3 left-4 right-4 text-[11px] text-slate-400">
        Illustrative visual, not a coverage map.
      </p>
    </div>
  );
}