import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import type { HealthPackage, Language } from '../types';
import { formatPrice, getDiscountPercent, formatNumber } from '../utils/format';

interface PackagesSectionProps {
  lang: Language;
  packages: HealthPackage[];
  onBookPackage: (pkg: HealthPackage) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  lang,
  packages,
  onBookPackage,
}) => {
  return (
    <section id="packages" className="py-14 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'কম্বো হেলথ প্যাকেজ' : 'Combo Health Packages'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {lang === 'bn'
              ? 'একসাথে সাশ্রয়ী স্বাস্থ্য চেকআপ প্যাকেজ'
              : 'All-in-One Affordable Checkup Packages'}
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            {lang === 'bn'
              ? 'একসাথে একাধিক জরুরি পরীক্ষা আরও কম খরচে করার জন্য আমাদের নির্ধারিত প্যাকেজসমূহ।'
              : 'Bundled primary tests designed to save even more on routine checkups.'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const discount = getDiscountPercent(
              pkg.regularPrice,
              pkg.subsidizedPrice
            );
            const items =
              lang === 'bn' ? pkg.includedTestsBn : pkg.includedTestsEn;

            return (
              <div
                key={pkg.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50/70 to-white p-6 shadow-sm hover:shadow-md hover:border-teal-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
                      {lang === 'bn' ? pkg.badgeBn : pkg.badgeEn}
                    </span>
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                      {formatNumber(discount, lang)}%{' '}
                      {lang === 'bn' ? 'সাশ্রয়' : 'OFF'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-3">
                    {lang === 'bn' ? pkg.nameBn : pkg.nameEn}
                  </h3>

                  <div className="flex items-baseline gap-2.5 mb-5">
                    <span className="text-3xl font-extrabold text-teal-700">
                      {formatPrice(pkg.subsidizedPrice, lang)}
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(pkg.regularPrice, lang)}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {items.map((testName, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{testName}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onBookPackage(pkg)}
                  className="w-full py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  {lang === 'bn'
                    ? 'এই প্যাকেজটি বুক করুন'
                    : 'Book This Package'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
