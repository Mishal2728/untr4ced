import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';

import type { Currency } from '@/lib/currency';

// Same output as formatPrice(): $459 · ₹42,999 · 37 990 ₽ — but every digit rolls.
const LOCALE: Record<Currency, string> = { USD: 'en-US', INR: 'en-IN', RUB: 'ru-RU' };

type Props = {
  amount: number;
  currency: Currency;
  className?: string;
  /** roll duration in ms */
  duration?: number;
  motionBlur?: boolean;
};

/** Odometer-style price: digits roll to the new value (tier or currency change). */
export function RollingPrice({ amount, currency, className, duration = 650, motionBlur = true }: Props) {
  return (
    <RollingNumber
      value={amount}
      locales={LOCALE[currency]}
      format={{ style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0, minimumFractionDigits: 0 }}
      duration={duration}
      motionBlur={motionBlur}
      className={className}
    />
  );
}
