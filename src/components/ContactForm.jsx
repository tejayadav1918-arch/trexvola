import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Loader2, Info } from 'lucide-react';
import { services } from '../data/services';

const initial = {
  name: '',
  phone: '',
  email: '',
  from: '',
  to: '',
  service: '',
  details: '',
};

const OTHER = 'Other / Not sure yet';
export const serviceOptions = [...services.map((s) => s.title), OTHER];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  else if (v.name.trim().length < 2) e.name = 'Name must be at least 2 characters.';

  const digits = v.phone.replace(/[\s\-()]/g, '');
  if (!digits) e.phone = 'Please enter your phone number.';
  else if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(digits) && !/^\+\d{8,15}$/.test(digits))
    e.phone = 'Enter a valid phone number, e.g. +91 98765 43210.';

  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = 'Enter a valid email address, e.g. name@company.com.';

  if (!v.from.trim()) e.from = 'Please enter the origin city.';
  if (!v.to.trim()) e.to = 'Please enter the destination city.';
  if (!v.service) e.service = 'Please select a service.';
  if (!v.details.trim()) e.details = 'Please describe your cargo.';
  else if (v.details.trim().length < 10) e.details = 'Please add a little more detail (at least 10 characters).';
  return e;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-deep">
        {label} <span className="text-brand-orange" aria-hidden="true">*</span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const location = useLocation();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success

  // Preselect service when arriving from a Services "Enquire Now" button
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get('service');
    if (!requested) return;
    const match = services.find((s) => s.id === requested);
    if (match) setValues((prev) => ({ ...prev, service: match.title }));
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === 'success') setStatus('idle');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(first)?.focus();
      return;
    }
    setStatus('loading');
    // Frontend-only simulation: nothing is sent anywhere.
    setTimeout(() => {
      setStatus('success');
      setValues(initial);
    }, 1200);
  };

  const cls = (name) => `input-field ${errors[name] ? '!border-red-500 !ring-red-200' : ''}`;
  const aria = (name) => ({
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
      <h2 className="text-2xl font-bold text-navy-deep">Send Us Your Requirement</h2>
      <p className="mt-2 text-sm text-slate-600">Fields marked * are required.</p>

      {status === 'success' && (
        <div role="status" className="mt-6 flex gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your enquiry details passed validation.</p>
            <p className="mt-1">
              This is a frontend demo form, so your details have <strong>not</strong> been sent or saved. To reach
              our team, please call, email or message us on WhatsApp using the contact details on this page.
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full Name" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={handleChange} className={cls('name')} placeholder="Your full name" {...aria('name')} />
        </Field>
        <Field id="phone" label="Phone Number" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} className={cls('phone')} placeholder="+91 98765 43210" {...aria('phone')} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="email" label="Email Address" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} className={cls('email')} placeholder="name@company.com" {...aria('email')} />
          </Field>
        </div>
        <Field id="from" label="From City" error={errors.from}>
          <input id="from" name="from" type="text" value={values.from} onChange={handleChange} className={cls('from')} placeholder="e.g. Hyderabad" {...aria('from')} />
        </Field>
        <Field id="to" label="To City" error={errors.to}>
          <input id="to" name="to" type="text" value={values.to} onChange={handleChange} className={cls('to')} placeholder="e.g. Mumbai / Dubai" {...aria('to')} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="service" label="Service Required" error={errors.service}>
            <select id="service" name="service" value={values.service} onChange={handleChange} className={cls('service')} {...aria('service')}>
              <option value="">Select a service</option>
              {serviceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="details" label="Cargo Details" error={errors.details}>
            <textarea id="details" name="details" rows={5} value={values.details} onChange={handleChange} className={cls('details')} placeholder="Type of goods, approximate weight / volume, packaging, preferred timeline…" {...aria('details')} />
          </Field>
        </div>
      </div>

      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Submitting…
          </>
        ) : (
          'Submit Enquiry'
        )}
      </button>

      <p className="mt-4 flex gap-2 text-xs text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        This website has no backend. Submitting this form does not send or store your enquiry.
      </p>
    </form>
  );
}
