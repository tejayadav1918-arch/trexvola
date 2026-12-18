import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Navbar';
import { navigation } from '../data/navigation';
import { footerServices } from '../data/services';
import { company } from '../data/company';

const colTitle = 'mb-5 text-sm font-semibold uppercase tracking-wider text-brand-orange';
const linkCls = 'text-sm text-slate-300 transition-colors hover:text-brand-orange';

export default function Footer() {
  return (
    <footer className="border-t-4 border-brand-orange bg-navy-deep text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link to="/" aria-label="TREXVOLA CARGO home">
            <Logo />
          </Link>
          <p className="mt-4 text-sm font-semibold text-white">{company.legalName}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Connecting businesses through dependable freight forwarding and logistics solutions.
          </p>
        </div>

        <div>
          <h3 className={colTitle}>Quick Links</h3>
          <ul className="space-y-3">
            {navigation.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={colTitle}>Our Services</h3>
          <ul className="space-y-3">
            {footerServices.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className={linkCls}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={colTitle}>Contact Information</h3>
          <ul className="space-y-4 text-sm text-slate-300">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true" />
              <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange">
                {company.addressFull}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="break-all hover:text-brand-orange">
                {company.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true" />
              <a href={`tel:${company.phoneTel}`} className="hover:text-brand-orange">
                {company.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 pb-24 text-center text-sm text-slate-400 sm:pb-6">
          © 2026 TREXVOLA CARGO PRIVATE LIMITED. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
