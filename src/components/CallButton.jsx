import { Phone } from 'lucide-react';
import { company } from '../data/company';

export default function CallButton() {
  return (
    <a
      href={`tel:${company.phoneTel}`}
      aria-label={`Call ${company.phoneDisplay}`}
      className="fixed bottom-5 left-4 z-40 flex h-14 items-center gap-2 rounded-full bg-brand-orange px-5 font-semibold text-white shadow-card transition-transform duration-300 hover:scale-105 sm:left-6"
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      <span className="text-sm">Call Now</span>
    </a>
  );
}
