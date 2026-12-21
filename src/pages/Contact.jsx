
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import Reveal from '../components/Reveal';
import { company } from '../data/company';
import { images } from '../data/images';

export default function Contact() {
  const cards = [
    {
      icon: MapPin,
      title: 'Address',
      content: company.addressFull,
      href: company.mapsLink,
      external: true,
      cta: 'Open in Google Maps',
    },
    {
      icon: Mail,
      title: 'Email',
      content: company.email,
      href: `mailto:${company.email}`,
      cta: 'Send an email',
      breakAll: true,
    },
    {
      icon: Phone,
      title: 'Phone',
      content: company.phoneDisplay,
      href: `tel:${company.phoneTel}`,
      cta: 'Call now',
    },
  ];

  return (
    <>
      <SEO
        title="Contact TREXVOLA CARGO | Get a Freight Quote"
        description="Get in touch with TREXVOLA CARGO for information about freight forwarding, cargo transportation and logistics requirements. Contact us by phone or email."
        keywords="contact Trexvola Cargo, freight quote, logistics enquiry, cargo enquiry, transportation services"
      />

      <Hero
        image={images.heroContact}
        imageAlt="Cargo warehouse where shipments are prepared for dispatch"
        eyebrow="Contact Us"
        title="Let's Talk About Your Cargo."
        text="Looking for cargo transportation or freight forwarding assistance? Get in touch with our team to discuss your requirements and explore suitable logistics solutions."
      />

      {/* Contact cards */}
      <section className="section-pad pb-0 sm:pb-0 lg:pb-0">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="h-full">
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/50 hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-navy text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                  <c.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-lg font-bold text-navy-deep">{c.title}</h2>
                <p className={`mt-2 flex-1 text-sm leading-relaxed text-slate-600 ${c.breakAll ? 'break-all' : ''}`}>{c.content}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange">
                  {c.cta} {c.external && <ExternalLink className="h-4 w-4" aria-hidden="true" />}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + map */}
      <section className="section-pad">
        <div className="container-x grid items-start gap-10 lg:grid-cols-5">
          <Reveal variant="left" className="lg:col-span-3">
            <ContactForm />
          </Reveal>
          <Reveal variant="right" className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
              <iframe
                title="Map of Sultan Bazar, Hyderabad, Telangana"
                src={company.mapsEmbed}
                className="h-80 w-full border-0 sm:h-96 lg:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="p-5">
                <h2 className="font-bold text-navy-deep">Find Us</h2>
                <p className="mt-1 text-sm text-slate-600">Sultan Bazar, Hyderabad, Telangana, India.</p>
                <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-outline-dark mt-4 w-full">
                  Get Directions <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <SectionTitle
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            subtitle="Find answers to common questions about cargo transportation and logistics."
          />
          <FAQ />
        </div>
      </section>
    </>
  );
}
