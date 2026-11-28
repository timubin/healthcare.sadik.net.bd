import React from 'react';
import {
  ArrowDown,
  BadgePercent,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import type { Language } from '../types';
import { formatNumber } from '../utils/format';

interface HeroProps {
  lang: Language;
  activeTestsCount: number;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  activeTestsCount,
  onOpenBooking,
}) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white"
    >
      {/* Subtle decorative pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs sm:text-sm font-medium text-teal-100">
              <HeartHandshake className="w-4 h-4 text-amber-300" />
              <span>
                {lang === 'bn'
                  ? 'অলাভজনক ও মানবিক স্বাস্থ্যসেবা উদ্যোগ'
                  : 'Non-Profit Humanitarian Healthcare Initiative'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
              {lang === 'bn' ? (
                <>
                  অর্থের অভাবে নয়,{' '}
                  <span className="text-amber-300">সবার জন্য</span> মানসম্মত
                  প্রাথমিক স্বাস্থ্য পরীক্ষা
                </>
              ) : (
                <>
                  Quality Primary Diagnostics{' '}
                  <span className="text-amber-300">Accessible to All</span> at
                  Minimal Cost
                </>
              )}
            </h2>

            <p className="text-base sm:text-lg text-teal-100/90 max-w-2xl leading-relaxed">
              {lang === 'bn'
                ? 'দরিদ্র, শ্রমজীবী ও অসহায় মানুষের জন্য বাজারের তুলনায় ৬০%–৮০% কম মূল্যে (এবং অতি দরিদ্রদের জন্য সম্পূর্ণ বিনামূল্যে) রক্ত, ডায়াবেটিস, প্রেশার ও প্রয়োজনীয় প্রাথমিক টেস্ট এবং চেকআপ সেবা।'
                : 'Providing essential blood tests, diabetes screening, ECG, and primary health checkups at 60%–80% subsidized rates—and completely free for ultra-poor patients.'}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#tests"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm sm:text-base shadow-lg shadow-amber-950/20 transition-all"
              >
                <span>
                  {lang === 'bn' ? 'টেস্ট ও মূল্য তালিকা দেখুন' : 'Browse Tests & Prices'}
                </span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base transition-all cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4 text-teal-200" />
                <span>
                  {lang === 'bn' ? 'অনলাইন সিরিয়াল নিন' : 'Book an Appointment'}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-xl">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-amber-300">
                  {formatNumber(activeTestsCount, lang)}+
                </p>
                <p className="text-xs sm:text-sm text-teal-100">
                  {lang === 'bn' ? 'প্রাথমিক টেস্ট ও পরীক্ষা' : 'Primary Tests'}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-amber-300">
                  {lang === 'bn' ? '৭৫%' : '75%'}
                </p>
                <p className="text-xs sm:text-sm text-teal-100">
                  {lang === 'bn' ? 'পর্যন্ত বিশেষ ছাড়' : 'Average Subsidy'}
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-amber-300">
                  {lang === 'bn' ? '৳০' : '৳0'}
                </p>
                <p className="text-xs sm:text-sm text-teal-100">
                  {lang === 'bn' ? 'অতি-দরিদ্র সহায়তা' : 'Ultra-Poor Support'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-slate-900 p-6 sm:p-7 shadow-2xl border border-teal-100 space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  {lang === 'bn' ? 'স্বচ্ছ ও নির্ভুল সেবা' : 'Transparent & Accurate'}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                  <BadgePercent className="w-3.5 h-3.5" />
                  {lang === 'bn' ? 'স্বল্পমূল্য গ্যারান্টি' : 'Low-Cost Guarantee'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                {lang === 'bn'
                  ? 'আমাদের কেন্দ্রে যেসব সুবিধা পাবেন'
                  : 'What You Get at Our Center'}
              </h3>

              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  {
                    bn: 'দক্ষ মেডিকেল টেকনোলজিস্ট দ্বারা ডিজিটাল ল্যাব পরীক্ষা',
                    en: 'Digital lab diagnostics by certified medical technologists',
                  },
                  {
                    bn: 'মাত্র ১৫ মিনিট থেকে ২ ঘণ্টার মধ্যে দ্রুত রিপোর্ট প্রদান',
                    en: 'Fast report delivery within 15 minutes to 2 hours',
                  },
                  {
                    bn: 'রক্তচাপ, অক্সিজেন ও প্রাথমিক পরামর্শ সম্পূর্ণ বিনামূল্যে',
                    en: 'Free blood pressure, SpO2 check, and primary guidance',
                  },
                  {
                    bn: 'অসহায় রোগীদের জন্য যাকাত ও মানবিক ফান্ড থেকে বিশেষ ছাড়',
                    en: 'Extra fee waiver available from our Humanitarian Relief Fund',
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                    <span>{lang === 'bn' ? item.bn : item.en}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>
                  {lang === 'bn'
                    ? 'কোনো লুকানো চার্জ নেই'
                    : 'No hidden charges'}
                </span>
                <a
                  href="#tests"
                  className="text-teal-700 font-bold hover:underline"
                >
                  {lang === 'bn' ? 'সব টেস্ট দেখুন →' : 'View All Tests →'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
