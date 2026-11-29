export type CurrencyCode = 'GBP' | 'USD' | 'AUD' | 'CAD' | 'EUR' | 'INR';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  countryHint: string;
  rateFromInr: number;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'GBP', symbol: '£', label: 'GBP (£)', countryHint: 'United Kingdom', rateFromInr: 0.0094 },
  { code: 'USD', symbol: '$', label: 'USD ($)', countryHint: 'United States', rateFromInr: 0.0119 },
  { code: 'AUD', symbol: 'A$', label: 'AUD (A$)', countryHint: 'Australia', rateFromInr: 0.0182 },
  { code: 'CAD', symbol: 'C$', label: 'CAD (C$)', countryHint: 'Canada', rateFromInr: 0.0165 },
  { code: 'EUR', symbol: '€', label: 'EUR (€)', countryHint: 'Europe / Italy', rateFromInr: 0.0110 },
  { code: 'INR', symbol: '₹', label: 'INR (₹)', countryHint: 'India', rateFromInr: 1 },
];

export const CURRENCY_MAP: Record<CurrencyCode, CurrencyConfig> = CURRENCIES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<CurrencyCode, CurrencyConfig>
);

export function formatPriceFromInr(baseInr: number, currency: CurrencyCode): string {
  const config = CURRENCY_MAP[currency];
  if (currency === 'INR') {
    return `${config.symbol}${Math.round(baseInr).toLocaleString('en-IN')}`;
  }
  const converted = Math.round((baseInr * config.rateFromInr) / 5) * 5;
  return `${config.symbol}${converted.toLocaleString('en-US')}`;
}
