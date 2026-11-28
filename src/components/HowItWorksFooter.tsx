import React from 'react';
import {
  Clock,
  HeartPulse,
  MapPin,
  Phone,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import type { CenterSettings, Language } from '../types';

interface HowItWorksFooterProps {
  lang: Language;
  settings: CenterSettings;
  onOpenBooking: () => void;
}

export const HowItWorksFooter: React.FC<HowItWorksFooterProps> = ({
  lang,
  settings,
  onOpenBooking,
}) => {
  const steps = [
    {
      num: lang === 'bn' ? '১' : '1',
      icon: Stethoscope,
      titleBn: 'প্রয়োজনীয় টেস্ট বাছাই করুন',
      titleEn: 'Select Your Tests',
      descBn:
        'তালিকা থেকে প্রয়োজনীয় রক্ত, ডায়াবেটিস বা প্রাথমিক চেকআপ বাছাই করে আগেই খরচ জেনে নিন।',
      descEn:
        'Browse our transparent catalog and see the subsidized cost upfront.',
    },
    {
      num: lang === 'bn' ? '২' : '2',
      icon: UserCheck,
      titleBn: 'কেন্দ্রে এসে নমুনা দিন',
      titleEn: 'Visit & Give Sample',
      descBn:
        'আপনার টোকেন নম্বর নিয়ে নির্ধারিত সময়ে আমাদের হেলথ কেয়ার কেন্দ্রে চলে আসুন।',
      descEn:
        'Arrive at our center with your token number for quick, hygienic sample collection.',
    },
    {
      num: lang === 'bn' ? '৩' : '3',
      icon: Clock,
      titleBn: 'দ্রুত রিপোর্ট ও পরামর্শ নিন',
      titleEn: 'Get Fast Results',
      descBn:
        'অল্প সময়ের মধ্যেই নির্ভুল রিপোর্ট ও প্রাথমিক স্বাস্থ্য পরামর্শ বুঝে নিন।',
      descEn:
        'Receive accurate lab reports within minutes to hours with primary guidance.',
    },
  ];

  return (
    <>
      {/* How It Works */}
      <section id="how-it-works" className="py-14 bg-[#F7FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {lang === 'bn'
                ? 'কীভাবে সহজে সেবা গ্রহণ করবেন?'
                : 'How to Receive Care in 3 Easy Steps'}
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              {lang === 'bn'
                ? 'কোনো জটিলতা ছাড়াই মাত্র ৩টি সহজ ধাপে প্রাথমিক চিকিৎসা ও পরীক্ষা।'
                : 'Simple, dignified, and hassle-free process for every patient.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm relative"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-extrabold text-teal-100">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {lang === 'bn' ? step.titleBn : step.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'bn' ? step.descBn : step.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-white">
                <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg">
                  {lang === 'bn' ? settings.centerNameBn : settings.centerNameEn}
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {lang === 'bn'
                  ? 'মানবতার কল্যাণে ও দরিদ্র মানুষের স্বাস্থ্য সুরক্ষায় নিবেদিত একটি সামাজিক ও অলাভজনক প্রাথমিক স্বাস্থ্যসেবা কেন্দ্র।'
                  : 'A social & non-profit primary diagnostic center dedicated to serving underprivileged communities.'}
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <h4 className="font-bold text-white text-base mb-3">
                {lang === 'bn' ? 'যোগাযোগ ও ঠিকানা' : 'Contact & Location'}
              </h4>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{lang === 'bn' ? settings.addressBn : settings.addressEn}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{settings.helpline}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{lang === 'bn' ? settings.hoursBn : settings.hoursEn}</span>
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-white text-base">
                {lang === 'bn' ? 'জরুরি সেবা ও সহায়তা' : 'Need Immediate Help?'}
              </h4>
              <p className="text-sm text-slate-400">
                {lang === 'bn'
                  ? 'যেকোনো প্রাথমিক পরীক্ষার জন্য সরাসরি সিরিয়াল নিন অথবা হেল্পলাইনে কল করুন।'
                  : 'Book your primary test online or call our helpline directly.'}
              </p>
              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'এখনই সিরিয়াল নিন' : 'Book Appointment'}
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()}{' '}
              {lang === 'bn' ? settings.centerNameBn : settings.centerNameEn} —
              healthcare.sadik.net.bd
            </p>
            <p>
              {lang === 'bn'
                ? 'সবার জন্য সাশ্রয়ী ও মানবিক স্বাস্থ্যসেবা'
                : 'Compassionate & Affordable Care for All'}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
