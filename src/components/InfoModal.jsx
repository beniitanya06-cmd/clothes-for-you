import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const MODAL_CONTENT = {
  shipping: {
    title: 'Shipping & Express Delivery',
    body: [
      'Complimentary express air courier across India on all orders above ₹4,000. Orders under ₹4,000 ship for a flat ₹250.',
      'All orders dispatch from our Ahmedabad studio within 24 business hours in unbleached archival calico dust bags.',
      'International DHL Express shipping is available to the US, UK, and EU with duties calculated at checkout.',
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    body: [
      'Unworn garments with original tags attached may be returned or exchanged within 14 days of delivery.',
      'Size exchanges are complimentary across India—our courier collects the return and dispatches your replacement simultaneously.',
      'Complimentary trouser hemming is available upon request at our Bengaluru and Ahmedabad studios.',
    ],
  },
  account: {
    title: 'Kora & Loom Studio Account',
    body: [
      'Signed-in studio members receive early access to Edition drops, complimentary trouser hemming, and garment care tracking.',
      'Use promo code AUTUMN10 in your Shopping Bag for 10% seasonal privilege, or LOOM500 for ₹500 studio credit.',
    ],
  },
};

export default function InfoModal({ topic, onClose }) {
  useEffect(() => {
    if (!topic) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [topic, onClose]);

  if (!topic || !MODAL_CONTENT[topic]) return null;
  const content = MODAL_CONTENT[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md bg-surface border border-border rounded-md shadow-drawer overflow-hidden">
        <div className="px-5 py-4 border-b border-border bg-canvas flex items-center justify-between">
          <h3
            id="info-modal-title"
            className="font-display text-base font-semibold text-ink"
          >
            {content.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-stone hover:text-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 space-y-3 text-sm text-stone leading-relaxed">
          {content.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
