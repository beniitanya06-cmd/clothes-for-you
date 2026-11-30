import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_CAMPAIGN } from '../data/products';

export default function HeroBanner({ onShopKnitwear }) {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-surface-muted border-b border-border"
    >
      <div className="relative w-full h-[520px] sm:h-[580px] lg:h-[640px]">
        <img
          src={HERO_CAMPAIGN.image}
          alt="Kora & Loom Autumn Knitwear campaign featuring wool and organic cotton layering"
          className="w-full h-full object-cover object-center"
        />

        {/* High-contrast warm editorial gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/35 to-ink/10 sm:bg-gradient-to-r sm:from-ink/75 sm:via-ink/35 sm:to-transparent"
        />

        {/* Hero Copy & Single Primary CTA */}
        <div className="absolute inset-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col justify-end sm:justify-center pb-10 sm:pb-0">
          <div className="max-w-xl text-white">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-block w-6 h-[2px] bg-white/80" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                {HERO_CAMPAIGN.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-tight leading-[1.08] mb-4">
              {HERO_CAMPAIGN.headline}
            </h1>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-md mb-6">
              {HERO_CAMPAIGN.subcopy}
            </p>

            <button
              type="button"
              onClick={onShopKnitwear}
              className="inline-flex items-center gap-2.5 bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.1em] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{HERO_CAMPAIGN.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact provenance strip */}
      <div className="bg-surface border-t border-border">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            <span className="text-ink font-medium">100% Traceable Fibers</span>
            <span className="text-stone hidden md:inline">• 19.5μ Merino &amp; Organic Cotton</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            <span className="text-ink font-medium">260–480 GSM Fabric Weights</span>
            <span className="text-stone hidden md:inline">• Pre-shrunk &amp; enzyme-washed</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            <span className="text-ink font-medium">Studio Hemming &amp; Care</span>
            <span className="text-stone hidden md:inline">• Bengaluru, Mumbai &amp; Ahmedabad</span>
          </div>
        </div>
      </div>
    </section>
  );
}
