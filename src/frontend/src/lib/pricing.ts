import type { Currency } from '../hooks/usePricingCurrency';

// Base prices in USD
const BASE_PRICES = {
  foundation: 2500,
  acceleration: 7500,
  enterprise: 15000
};

// Conversion rates (approximate, for demonstration)
const CONVERSION_RATES: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  CHF: 0.88,
  AUD: 1.52,
  CAD: 1.36,
  SGD: 1.34,
  NZD: 1.63,
  AED: 3.67,
  SAR: 3.75,
  INR: 83.12
};

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  CHF: 'CHF',
  AUD: 'A$',
  CAD: 'C$',
  SGD: 'S$',
  NZD: 'NZ$',
  AED: 'AED',
  SAR: 'SAR',
  INR: '₹'
};

export function convertPrice(basePrice: number, currency: Currency): number {
  return Math.round(basePrice * CONVERSION_RATES[currency]);
}

export function formatPrice(price: number, currency: Currency): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  const convertedPrice = convertPrice(price, currency);
  
  // Format with commas
  const formatted = convertedPrice.toLocaleString('en-US');
  
  // Place symbol appropriately
  if (['EUR', 'CHF', 'AED', 'SAR'].includes(currency)) {
    return `${formatted} ${symbol}`;
  }
  return `${symbol}${formatted}`;
}

export function getPlanPrice(plan: 'foundation' | 'acceleration' | 'enterprise', currency: Currency): string {
  return formatPrice(BASE_PRICES[plan], currency);
}
