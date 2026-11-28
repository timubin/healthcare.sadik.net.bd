import React from 'react';
import {
  ClipboardList,
  HeartPulse,
  Languages,
  Phone,
  Settings,
} from 'lucide-react';
import type { CenterSettings, Language } from '../types';
import { formatNumber } from '../utils/format';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  selectedCount: number;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
  settings: CenterSettings;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  selectedCount,
  onOpenBooking,
  onOpenAdmin,
  settings,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-teal-100/80 bg-white/95 backdrop-blur-md no-print">
      {/* Top Helpline Bar */}
      <div className="bg-teal-800 text-teal-50 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-medium">
            <HeartPulse className="w-3.5 h-3.5 text-amber-300" />
            {lang === 'bn'
              ? 'দরিদ্র ও অসহায় মানুষের জন্য বিশেষ ছাড়ে এবং বিনামূল্যে প্রাথমিক স্বাস্থ্যসেবা'
              : 'Subsidized & Free Primary Healthcare for Underprivileged Communities'}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${settings.helpline}`}
              className="flex items-center gap-1 hover:text-amber-200 transition-colors font-semibold"
            >
              <Phone className="w-3 h-3" />
              {settings.helpline}
            </a>
            <span className="hidden sm:inline text-teal-200">
              {lang === 'bn' ? settings.hoursBn : settings.hoursEn}
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
              {lang === 'bn' ? settings.centerNameBn : settings.centerNameEn}
            </h1>
            <p className="text-[11px] text-teal-700 font-medium leading-none">
              healthcare.sadik.net.bd
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#tests" className="hover:text-teal-700 transition-colors">
            {lang === 'bn' ? 'টেস্ট তালিকা' : 'Tests & Checkups'}
          </a>
          <a href="#packages" className="hover:text-teal-700 transition-colors">
            {lang === 'bn' ? 'স্বাস্থ্য প্যাকেজ' : 'Health Packages'}
          </a>
          <a href="#how-it-works" className="hover:text-teal-700 transition-colors">
            {lang === 'bn' ? 'সেবা প্রক্রিয়া' : 'How It Works'}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            title="Switch Language"
          >
            <Languages className="w-3.5 h-3.5 text-teal-700" />
            <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
          </button>

          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-teal-200 bg-teal-50/70 hover:bg-teal-100 text-xs sm:text-sm font-semibold text-teal-800 transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">
              {lang === 'bn' ? 'অ্যাডমিন / টেস্ট যোগ' : 'Admin / Add Test'}
            </span>
          </button>

          <button
            onClick={onOpenBooking}
            className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" />
            <span>{lang === 'bn' ? 'সিরিয়াল নিন' : 'Book Now'}</span>
            {selectedCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-amber-400 text-slate-900">
                {formatNumber(selectedCount, lang)}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
