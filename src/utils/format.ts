import type { Language } from '../types';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatPrice(amount: number, lang: Language): string {
  if (amount <= 0) {
    return lang === 'bn' ? 'বিনামূল্যে' : 'Free';
  }
  const formatted = amount.toLocaleString('en-US');
  return lang === 'bn' ? `৳${toBengaliDigits(formatted)}` : `৳${formatted}`;
}

export function getDiscountPercent(regular: number, subsidized: number): number {
  if (regular <= 0) return 0;
  if (subsidized <= 0) return 100;
  const pct = Math.round(((regular - subsidized) / regular) * 100);
  return Math.max(0, Math.min(100, pct));
}

export function formatNumber(num: number, lang: Language): string {
  return lang === 'bn' ? toBengaliDigits(num) : String(num);
}
