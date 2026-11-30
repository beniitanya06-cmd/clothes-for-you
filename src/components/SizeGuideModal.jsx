import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const MEASUREMENTS = [
  { size: 'XS', chest: '36–37"', shoulder: '17.0"', length: '25.5"' },
  { size: 'S', chest: '38–39"', shoulder: '17.8"', length: '26.5"' },
  { size: 'M', chest: '40–41"', shoulder: '18.5"', length: '27.5"' },
  { size: 'L', chest: '42–43"', shoulder: '19.3"', length: '28.5"' },
  { size: 'XL', chest: '44–46"', shoulder: '20.1"', length: '29.5"' },
  { size: 'XXL', chest: '47–49"', shoulder: '21.0"', length: '30.5"' },
];

export default function SizeGuideModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-surface border border-border rounded-md shadow-drawer overflow-hidden">
        <div className="px-5 py-4 border-b border-border bg-canvas flex items-center justify-between">
          <h3
            id="size-guide-title"
            className="font-display text-base font-semibold text-ink"
          >
            Garment Size Guide (XS–XXL)
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="p-1 text-stone hover:text-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-stone leading-relaxed">
            Kora &amp; Loom silhouettes are cut with relaxed ease for natural drape. Take your usual size for an architectural fit, or size down in unisex knitwear for a closer shoulder line.
          </p>

          <div className="overflow-x-auto border border-border rounded-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-canvas text-stone uppercase tracking-[0.08em] border-b border-border">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Size</th>
                  <th className="py-2.5 px-3 font-semibold">Chest</th>
                  <th className="py-2.5 px-3 font-semibold">Shoulder</th>
                  <th className="py-2.5 px-3 font-semibold">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border tabular-nums">
                {MEASUREMENTS.map((row) => (
                  <tr key={row.size} className="hover:bg-canvas/70">
                    <td className="py-2 px-3 font-semibold text-ink">
                      {row.size}
                    </td>
                    <td className="py-2 px-3 text-stone">{row.chest}</td>
                    <td className="py-2 px-3 text-stone">{row.shoulder}</td>
                    <td className="py-2 px-3 text-stone">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
