export const CURRENCIES = {
  INR: {
    code: 'INR',
    symbol: '₹',
    label: 'India (INR ₹)',
    rate: 1,
    freeShippingThreshold: 4000,
    locale: 'en-IN',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'United States (USD $)',
    rate: 0.012,
    freeShippingThreshold: 120,
    locale: 'en-US',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    label: 'Europe (EUR €)',
    rate: 0.011,
    freeShippingThreshold: 110,
    locale: 'en-IE',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    label: 'United Kingdom (GBP £)',
    rate: 0.0095,
    freeShippingThreshold: 95,
    locale: 'en-GB',
  },
};

export function formatPrice(amountInInr, currencyCode = 'INR') {
  const config = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const converted =
    currencyCode === 'INR'
      ? Math.round(amountInInr)
      : Math.round(amountInInr * config.rate);

  return `${config.symbol}${converted.toLocaleString(config.locale)}`;
}

export const PROMO_CODES = {
  AUTUMN10: {
    code: 'AUTUMN10',
    type: 'percent',
    value: 10,
    description: '10% Seasonal Knitwear Privilege',
  },
  LOOM500: {
    code: 'LOOM500',
    type: 'flat_inr',
    value: 500,
    description: '₹500 Studio Welcome Credit',
  },
};

export function calculatePromoDiscount(subtotalInr, promoCode) {
  if (!promoCode) return 0;
  const entry = PROMO_CODES[promoCode.toUpperCase()];
  if (!entry) return 0;
  if (entry.type === 'percent') {
    return Math.round((subtotalInr * entry.value) / 100);
  }
  return Math.min(subtotalInr, entry.value);
}
