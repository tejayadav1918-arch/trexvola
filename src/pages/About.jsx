import {
  Target,
  Eye,
  ShieldCheck,
  Eye as EyeIcon,
  HeartHandshake,
  Zap,
  BadgeCheck,
  TrendingUp,
  Plane,
  Truck,
  FileText,
  FileCheck2,
  Warehouse,
  MapPin,
} from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { images } from '../data/images';

const values = [
  { icon: ShieldCheck, title: 'Reliability', text: 'Dependable coordination so you can plan with confidence.' },
  { icon: EyeIcon, title: 'Transparency', text: 'Clear, honest communication at every stage of a shipment.' },
  { icon: HeartHandshake, title: 'Customer Commitment', text: 'Your requirement drives how we plan and respond.' },
  { icon: Zap, title: 'Efficiency', text: 'Organised processes that keep cargo moving without avoidable delay.' },
  { icon: BadgeCheck, title: 'Professionalism', text: 'Courteous, accurate and accountable in everything we do.' },
  { icon: TrendingUp, title: 'Continuous Improvement', text: 'Learning from every shipment to serve customers better.' },
];

const expertise = [
  { icon: FileText, text: 'Freight forwarding coordination' },
  { icon: Plane, text: 'Air and ocean cargo solutions' },
  { icon: Truck, text: 'Road transportation coordination' },
  { icon: FileText, text: 'Import and export documentation assistance' },
  { icon: FileCheck2, text: 'Customs clearance assistance' },
  { icon: Warehouse, text: 'Cargo handling and distribution coordination' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us | TREXVOLA CARGO PRIVATE LIMITED"
        description="Learn about TREXVOLA CARGO PRIVATE LIMITED, a Hyderabad-based freight forwarding business focused on dependable cargo coordination, documentation support and clear communication."
        keywords="about Trexvola Cargo, freight forwarder Hyderabad, logistics company Hyderabad, cargo coordination"
      />

      <Hero
        image={images.heroAbout}
        imageAlt="Stacked shipping containers at a logistics yard"
        eyebrow="About Us"
        title="Connecting Businesses Through Smarter Logistics."
        text="TREXVOLA CARGO PRIVATE LIMITED is a Hyderabad-based freight forwarding business that helps companies coordinate cargo movement with planning, documentation support and clear communication."
      />

      {/* Who we are */}
      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">Who we are</p>
            <h2 className="text-3xl font-bold text-navy-deep sm:text-4xl">A Hyderabad-Based Freight Forwarding Partner</h2>
            <span className="mt-4 block h-1 w-14 rounded bg-brand-orange" aria-hidden="true" />
            <p className="mt-6 leading-relaxed text-slate-600">
              TREXVOLA CARGO PRIVATE LIMITED is a Hyderabad-based freight forwarding business focused on coordinating cargo
              movement and providing logistics-related services to businesses.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              In modern supply chains, goods rarely move in a straight line. Efficient cargo planning, transportation
              coordination, accurate documentation and timely communication all decide whether a shipment arrives smoothly or
              runs into delays. We aim to bring these pieces together so our customers can focus on their business.
            </p>
          </Reveal>
          <Reveal variant="right">
            <div className="group overflow-hidden rounded-lg shadow-card">
              <SmartImage zoom src={images.intro} alt="Logistics team coordinating cargo in a warehouse" className="aspect-[4/3] w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-pad bg-navy-deep">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal variant="left">
            <div className="h-full rounded-lg border border-white/10 bg-navy p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-orange text-white">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                To simplify cargo movement by delivering dependable, efficient, and customer-focused freight forwarding solutions.
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="h-full rounded-lg border border-white/10 bg-navy p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-orange text-white">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                To build lasting business relationships through reliable logistics coordination and become a trusted name in freight forwarding.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <div className="container-x">
          <SectionTitle eyebrow="What guides us" title="Our Core Values" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="group h-full rounded-lg border border-slate-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/50 hover:shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-md bg-navy text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                    <v.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy-deep">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <SectionTitle eyebrow="Capabilities" title="Our Expertise" subtitle="The logistics areas we help customers coordinate." />
          <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {expertise.map((e, i) => (
              <Reveal as="li" key={e.text} delay={(i % 2) * 0.08}>
                <div className="flex items-center gap-4 rounded-lg border-l-4 border-brand-orange bg-white p-5 shadow-soft">
                  <e.icon className="h-6 w-6 shrink-0 text-navy" aria-hidden="true" />
                  <span className="font-semibold text-navy-deep">{e.text}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Location */}
      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">Our location</p>
            <h2 className="text-3xl font-bold text-navy-deep sm:text-4xl">Based in Hyderabad, Telangana</h2>
            <span className="mt-4 block h-1 w-14 rounded bg-brand-orange" aria-hidden="true" />
            <p className="mt-6 leading-relaxed text-slate-600">
              Hyderabad is our business base. As a major commercial city in southern India, it is well connected by road, rail and
              air, which makes it a practical starting point for coordinating cargo to destinations across India and overseas.
            </p>
            <p className="mt-4 flex items-start gap-3 text-sm text-slate-600">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true" />
              Nakoda Complex, Hanuman Tekdi, Sultan Bazar, Hyderabad, Telangana - 500001, India.
            </p>
          </Reveal>
          <Reveal variant="right">
            <div className="group relative overflow-hidden rounded-lg shadow-card">
              <SmartImage zoom src={images.hyderabad} alt="Hyderabad city skyline, the business base of Trexvola Cargo" className="aspect-[4/3] w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded bg-brand-orange px-4 py-2 text-sm font-semibold text-white">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Hyderabad
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection title="Let's Move Your Business Forward." primary={{ label: 'Contact Us', to: '/contact' }} />
    </>
  );
}
