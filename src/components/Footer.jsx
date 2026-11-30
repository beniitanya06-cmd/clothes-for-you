import React, { useState } from 'react';
import { MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { CURRENCIES } from '../utils/currency';

const STORE_LOCATIONS = [
  { city: 'Bengaluru', area: '100 Feet Road, Indiranagar' },
  { city: 'Mumbai', area: 'Kala Ghoda, Fort' },
  { city: 'Ahmedabad', area: 'Navrangpura Textile Atelier' },
];

export default function Footer({
  currency,
  onCurrencyChange,
  onOpenSizeGuide,
  onOpenCareModal,
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setStatus({
        type: 'error',
        message: 'Please enter an email address.',
      });
      return;
    }

    if (!emailRegex.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'Enter a valid email address (e.g. name@domain.com).',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: `Subscribed ${trimmed} to seasonal dispatches & restock notes.`,
    });
    setEmail('');
  };

  return (
    <footer className="bg-surface border-t border-border mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-border">
          {/* Newsletter Signup with Validation */}
          <div className="lg:col-span-5 border-l-4 border-accent pl-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent block mb-1.5">
              Seasonal Dispatch
            </span>
            <h3 className="font-display text-lg font-medium text-ink mb-2">
              Kora &amp; Loom Textile Notes
            </h3>
            <p className="text-sm text-stone leading-relaxed mb-4 max-w-md">
              Early access to small-batch knitwear runs, GSM fabric monographs, and atelier restocks.
            </p>

            <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2 max-w-md">
              <div className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status.type === 'error') {
                      setStatus({ type: null, message: '' });
                    }
                  }}
                  aria-invalid={status.type === 'error'}
                  placeholder="you@example.com"
                  className={`flex-1 bg-canvas border rounded-sm px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-light focus:outline-none ${
                    status.type === 'error'
                      ? 'border-accent'
                      : 'border-border focus:border-accent'
                  }`}
                />
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.09em] transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </div>

              {status.type === 'error' && (
                <p
                  role="alert"
                  className="flex items-center gap-1.5 text-xs text-accent font-medium"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{status.message}</span>
                </p>
              )}

              {status.type === 'success' && (
                <p
                  role="status"
                  className="flex items-center gap-1.5 text-xs text-ink font-medium"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{status.message}</span>
                </p>
              )}
            </form>
          </div>

          {/* Customer Care Links */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink mb-3.5">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm text-stone">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCareModal('shipping')}
                  className="hover:text-accent transition-colors text-left"
                >
                  Shipping &amp; Express Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCareModal('returns')}
                  className="hover:text-accent transition-colors text-left"
                >
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="hover:text-accent transition-colors text-left"
                >
                  Size Guide (XS–XXL)
                </button>
              </li>
            </ul>
          </div>

          {/* Store Locations */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink mb-3.5">
              Store Locations
            </h4>
            <ul className="space-y-2.5 text-sm">
              {STORE_LOCATIONS.map((loc) => (
                <li key={loc.city} className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-accent mt-1 shrink-0" />
                  <div>
                    <span className="font-medium text-ink block leading-tight">
                      {loc.city}
                    </span>
                    <span className="text-xs text-stone">{loc.area}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal + Currency/Region Selector */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display font-semibold uppercase tracking-tight text-ink">
              Kora &amp; Loom
            </span>
            <span>© 2026 Kora &amp; Loom Atelier</span>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="footer-currency-select"
              className="text-[11px] font-medium uppercase tracking-[0.08em] text-stone"
            >
              Region &amp; Currency
            </label>
            <select
              id="footer-currency-select"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value)}
              className="bg-canvas border border-border rounded-sm px-2.5 py-1.5 text-xs font-medium text-ink focus:outline-none focus:border-accent"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
