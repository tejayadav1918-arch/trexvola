import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigation } from '../data/navigation';
import logo from "../data/logo.png";

export function Logo({ light = true }) {
  return (
   <span className="flex items-center gap-3" aria-label="TREXVOLA CARGO">
  <img
    src={logo}
    alt="TREXVOLA CARGO"
    className="h-12 w-12 object-contain"
  />

  <span className={`font-display text-lg font-extrabold tracking-wide sm:text-xl ${
    light ? "text-white" : "text-navy-deep"
  }`}>
    TREXVOLA <span className="text-brand-orange">CARGO PRIVATE LIMITED</span>
  </span>
</span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on every route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
      isActive ? 'text-brand-orange' : 'text-white hover:text-brand-orange'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-navy-deep/95 shadow-card backdrop-blur' : 'bg-navy-deep/60 backdrop-blur-sm'
      }`}
    >
      <div className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        <Link to="/" aria-label="TREXVOLA CARGO home">
          <Logo />
        </Link>

        {/* Desktop navigation: always fully expanded from lg up */}
        <nav className="hidden items-center lg:flex" aria-label="Primary">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 bg-brand-orange transition-transform duration-300 xl:inset-x-4 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary ml-3 !min-h-[44px] !px-5 !py-2.5">
            Get Quote
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-navy-deep lg:hidden">
          <nav className="container-x flex flex-col py-4" aria-label="Mobile">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center border-b border-white/10 text-base font-medium ${
                    isActive ? 'text-brand-orange' : 'text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-primary mt-5 w-full">
              Get Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
