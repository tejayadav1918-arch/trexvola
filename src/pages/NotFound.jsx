import { Link } from 'react-router-dom';
import { Home, Mail } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found | TREXVOLA CARGO" description="The page you are looking for could not be found." />
      <section className="flex min-h-[80vh] items-center bg-navy-deep pb-16 pt-32">
        <div className="container-x text-center">
          <p className="font-display text-7xl font-extrabold text-brand-orange sm:text-9xl">404</p>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">This shipment took a wrong turn.</h1>
          <p className="mx-auto mt-4 max-w-md text-slate-300">The page you are looking for does not exist or may have moved.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/" className="btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" /> Back to Home
            </Link>
            <Link to="/contact" className="btn-outline">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
