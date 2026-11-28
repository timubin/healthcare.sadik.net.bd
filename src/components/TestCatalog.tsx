import React, { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Info,
  Plus,
  Search,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/initialData';
import type { Language, MedicalTest, TestCategory } from '../types';
import { formatNumber, formatPrice, getDiscountPercent } from '../utils/format';

interface TestCatalogProps {
  lang: Language;
  tests: MedicalTest[];
  selectedTestIds: string[];
  onToggleTest: (id: string) => void;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

export const TestCatalog: React.FC<TestCatalogProps> = ({
  lang,
  tests,
  selectedTestIds,
  onToggleTest,
  onOpenBooking,
  onOpenAdmin,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    TestCategory | 'all' | 'free'
  >('all');

  const activeTests = useMemo(() => tests.filter((t) => t.isActive), [tests]);

  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeTests.filter((test) => {
      const matchesCategory =
        selectedCategory === 'all'
          ? true
          : selectedCategory === 'free'
            ? test.subsidizedPrice === 0
            : test.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        test.nameBn.toLowerCase().includes(q) ||
        test.nameEn.toLowerCase().includes(q) ||
        test.descriptionBn.toLowerCase().includes(q) ||
        test.descriptionEn.toLowerCase().includes(q)
      );
    });
  }, [activeTests, searchQuery, selectedCategory]);

  const selectedTotal = useMemo(() => {
    return activeTests
      .filter((t) => selectedTestIds.includes(t.id))
      .reduce((sum, t) => sum + t.subsidizedPrice, 0);
  }, [activeTests, selectedTestIds]);

  const selectedRegularTotal = useMemo(() => {
    return activeTests
      .filter((t) => selectedTestIds.includes(t.id))
      .reduce((sum, t) => sum + t.regularPrice, 0);
  }, [activeTests, selectedTestIds]);

  const categories: Array<{ id: TestCategory | 'all' | 'free'; bn: string; en: string }> = [
    { id: 'all', bn: 'সব টেস্ট', en: 'All Tests' },
    { id: 'free', bn: 'বিনামূল্যে (৳০)', en: 'Free (৳0)' },
    ...(Object.keys(CATEGORY_LABELS) as TestCategory[]).map((key) => ({
      id: key,
      bn: CATEGORY_LABELS[key].bn,
      en: CATEGORY_LABELS[key].en,
    })),
  ];

  return (
    <section id="tests" className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold mb-2.5">
              <Stethoscope className="w-3.5 h-3.5" />
              {lang === 'bn'
                ? 'প্রাথমিক ডায়াগনস্টিক ও পরীক্ষা-নিরীক্ষা'
                : 'Primary Diagnostic Tests & Checkups'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {lang === 'bn'
                ? 'স্বল্পমূল্যে সকল প্রাথমিক টেস্টের তালিকা'
                : 'Subsidized Primary Tests & Checkups'}
            </h2>
            <p className="text-slate-600 mt-1 text-sm sm:text-base">
              {lang === 'bn'
                ? 'প্রয়োজনীয় টেস্টগুলো বাছাই করে মোট খরচ দেখুন এবং সরাসরি সিরিয়াল নিন।'
                : 'Select the tests you need to estimate total cost and book your slot.'}
            </p>
          </div>

          <button
            onClick={onOpenAdmin}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-dashed border-teal-400 bg-teal-50/50 hover:bg-teal-100/80 text-teal-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>
              {lang === 'bn'
                ? 'নতুন টেস্ট / পরীক্ষা যোগ করুন'
                : 'Add New Test / Checkup'}
            </span>
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-8 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'টেস্টের নাম বা রোগের লক্ষণ লিখুন (যেমন: রক্ত, ডায়াবেটিস, জ্বর, ইসিজি)...'
                  : 'Search by test name or symptom (e.g., CBC, Sugar, Dengue, ECG)...'
              }
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm sm:text-base transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-teal-700 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {lang === 'bn' ? cat.bn : cat.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Test Cards Grid */}
        {filteredTests.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-600 font-medium">
              {lang === 'bn'
                ? 'দুঃখিত, আপনার খোঁজা কোনো টেস্ট পাওয়া যায়নি।'
                : 'No matching tests found.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-sm font-semibold text-teal-700 hover:underline cursor-pointer"
            >
              {lang === 'bn' ? 'সব টেস্ট দেখুন' : 'Show all tests'}
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTests.map((test) => {
              const isSelected = selectedTestIds.includes(test.id);
              const discount = getDiscountPercent(
                test.regularPrice,
                test.subsidizedPrice
              );
              const categoryLabel = CATEGORY_LABELS[test.category];

              return (
                <div
                  key={test.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-all bg-white ${
                    isSelected
                      ? 'border-teal-600 ring-2 ring-teal-500/20 shadow-md'
                      : 'border-slate-200 hover:border-teal-300 hover:shadow-sm'
                  }`}
                >
                  <div>
                    {/* Top Row: Category + Discount */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        {lang === 'bn' ? categoryLabel.bn : categoryLabel.en}
                      </span>

                      {test.subsidizedPrice === 0 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                          <Sparkles className="w-3 h-3" />
                          {lang === 'bn' ? 'সম্পূর্ণ বিনামূল্যে' : '100% FREE'}
                        </span>
                      ) : discount > 0 ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-bold">
                          {formatNumber(discount, lang)}%{' '}
                          {lang === 'bn' ? 'ছাড়' : 'OFF'}
                        </span>
                      ) : null}
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {lang === 'bn' ? test.nameBn : test.nameEn}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      {lang === 'bn' ? test.nameEn : test.nameBn}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {lang === 'bn' ? test.descriptionBn : test.descriptionEn}
                    </p>

                    {/* Meta Info */}
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        <span>
                          {lang === 'bn' ? 'রিপোর্ট সময়: ' : 'Report: '}
                          <strong className="text-slate-800">
                            {lang === 'bn' ? test.reportTimeBn : test.reportTimeEn}
                          </strong>
                        </span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <Info className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          {lang === 'bn'
                            ? test.preparationBn
                            : test.preparationEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-teal-700">
                          {formatPrice(test.subsidizedPrice, lang)}
                        </span>
                        {test.regularPrice > test.subsidizedPrice && (
                          <span className="text-xs text-slate-400 line-through">
                            {formatPrice(test.regularPrice, lang)}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {lang === 'bn'
                          ? 'দরিদ্র ও সাধারণ সহায়তা মূল্য'
                          : 'Subsidized patient fee'}
                      </p>
                    </div>

                    <button
                      onClick={() => onToggleTest(test.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-teal-50 hover:bg-teal-700 text-teal-800 hover:text-white border border-teal-200'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>{lang === 'bn' ? 'নির্বাচিত' : 'Added'}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>{lang === 'bn' ? 'বাছাই করুন' : 'Select'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Sticky Selection Estimate Bar */}
        {selectedTestIds.length > 0 && (
          <div className="fixed bottom-4 left-4 right-4 z-30 max-w-3xl mx-auto no-print">
            <div className="rounded-2xl bg-slate-900 text-white px-5 py-3.5 shadow-2xl border border-slate-700 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-300">
                  {lang === 'bn'
                    ? `${formatNumber(selectedTestIds.length, lang)}টি টেস্ট নির্বাচিত হয়েছে`
                    : `${selectedTestIds.length} test(s) selected`}
                </p>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-lg sm:text-xl font-bold text-amber-300">
                    {lang === 'bn' ? 'মোট খরচ: ' : 'Total: '}
                    {formatPrice(selectedTotal, lang)}
                  </span>
                  {selectedRegularTotal > selectedTotal && (
                    <span className="text-xs text-slate-400 line-through">
                      {formatPrice(selectedRegularTotal, lang)}
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm transition-colors cursor-pointer"
              >
                {lang === 'bn'
                  ? 'সিরিয়াল ও টোকেন নিন →'
                  : 'Proceed to Book →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
