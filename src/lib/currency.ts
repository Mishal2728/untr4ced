import { useEffect, useState } from 'react';

export type Currency = 'USD' | 'INR' | 'RUB';
export type Prices = Record<Currency, number>;

export const CURRENCIES: { code: Currency; symbol: string }[] = [
  { code: 'USD', symbol: '$' },
  { code: 'INR', symbol: '₹' },
  { code: 'RUB', symbol: '₽' },
];

const CURRENCY_KEY = 'untr4ced-currency';
const CHANGE_EVENT = 'untr4ced-currency-change';

const isCurrency = (v: unknown): v is Currency => v === 'USD' || v === 'INR' || v === 'RUB';

// INR/RUB are fixed, rounded prices based on ~₹92.6 and ~82.2 ₽ per USD (Nov 2026).
export const formatPrice = (amount: number, currency: Currency) => {
  if (currency === 'INR') return `₹${amount.toLocaleString('en-IN')}`;
  if (currency === 'RUB') return `${amount.toLocaleString('ru-RU').replace(/\s/g, '\u00a0')}\u00a0₽`;
  return `$${amount.toLocaleString('en-US')}`;
};

/** Saved choice → India timezone gives INR → Russian UI gives RUB → USD. */
export const initialCurrency = (ru: boolean): Currency => {
  if (typeof window === 'undefined') return ru ? 'RUB' : 'USD';
  try {
    const saved = window.localStorage.getItem(CURRENCY_KEY);
    if (isCurrency(saved)) return saved;
  } catch { /* storage unavailable */ }
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'INR';
  return ru ? 'RUB' : 'USD';
};

/** Shared currency preference — stays in sync across pages, components and tabs. */
export function useCurrency(ru: boolean) {
  const [currency, setCurrencyState] = useState<Currency>(() => initialCurrency(ru));

  useEffect(() => {
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<Currency>).detail;
      if (isCurrency(next)) setCurrencyState(next);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === CURRENCY_KEY && isCurrency(e.newValue)) setCurrencyState(e.newValue);
    };
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setCurrency = (next: Currency) => {
    setCurrencyState(next);
    try { window.localStorage.setItem(CURRENCY_KEY, next); } catch { /* storage unavailable */ }
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: next }));
  };

  return [currency, setCurrency] as const;
}
