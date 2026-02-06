import { useState, useEffect } from 'react';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'CHF' | 'AUD' | 'CAD' | 'SGD' | 'NZD' | 'AED' | 'SAR' | 'INR';

const CURRENCY_STORAGE_KEY = 'flowstack-selected-currency';

export function usePricingCurrency() {
  const [currency, setCurrency] = useState<Currency>(() => {
    const stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
    return (stored as Currency) || 'USD';
  });

  useEffect(() => {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  }, [currency]);

  return { currency, setCurrency };
}
