import React, { useState } from 'react';
import {
  CheckCircle2,
  HeartHandshake,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import type { BookingRecord, CenterSettings, Language, MedicalTest } from '../types';
import { formatPrice } from '../utils/format';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  tests: MedicalTest[];
  selectedTestIds: string[];
  onToggleTest: (id: string) => void;
  onClearSelected: () => void;
  onCreateBooking: (
    booking: Omit<BookingRecord, 'id' | 'tokenNumber' | 'status' | 'createdAt'>
  ) => BookingRecord;
  settings: CenterSettings;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  lang,
  tests,
  selectedTestIds,
  onToggleTest,
  onClearSelected,
  onCreateBooking,
  settings,
}) => {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [preferredDate, setPreferredDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [preferredSlot, setPreferredSlot] = useState<
    'morning' | 'afternoon' | 'evening'
  >('morning');
  const [needsFinancialAid, setNeedsFinancialAid] = useState(false);
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);

  if (!isOpen) return null;

  const selectedTests = tests.filter((t) => selectedTestIds.includes(t.id));
  const totalSubsidized = selectedTests.reduce(
    (sum, t) => sum + t.subsidizedPrice,
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) return;

    const record = onCreateBooking({
      patientName: patientName.trim(),
      phone: phone.trim(),
      age: age.trim() || 'N/A',
      preferredDate,
      preferredSlot,
      needsFinancialAid,
      notes: notes.trim(),
      selectedTestIds: [...selectedTestIds],
      totalSubsidizedPrice: needsFinancialAid ? 0 : totalSubsidized,
    });

    setConfirmedBooking(record);
    onClearSelected();
  };

  const handleResetAndClose = () => {
    setConfirmedBooking(null);
    setPatientName('');
    setPhone('');
    setAge('');
    setNotes('');
    setNeedsFinancialAid(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-teal-800 text-white px-6 py-4 flex items-center justify-between no-print">
          <div>
            <h3 className="text-lg font-bold">
              {confirmedBooking
                ? lang === 'bn'
                  ? 'আপনার সিরিয়াল নিশ্চিত হয়েছে'
                  : 'Appointment Confirmed'
                : lang === 'bn'
                  ? 'অনলাইন সিরিয়াল ও টেস্ট বুকিং'
                  : 'Book Tests & Appointment'}
            </h3>
            <p className="text-xs text-teal-100">
              {lang === 'bn' ? settings.centerNameBn : settings.centerNameEn}
            </p>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {confirmedBooking ? (
          <div className="p-6 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                {lang === 'bn' ? 'টোকেন নম্বর:' : 'Token Number:'}{' '}
                <span className="text-teal-700">
                  {confirmedBooking.tokenNumber}
                </span>
              </h4>
              <p className="text-sm text-slate-600">
                {lang === 'bn'
                  ? 'কেন্দ্রে এসে এই টোকেন নম্বরটি দেখান অথবা স্ক্রিনশট/প্রিন্ট নিয়ে আসুন।'
                  : 'Please show this token number or bring a printout when you visit.'}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {lang === 'bn' ? 'রোগীর নাম:' : 'Patient:'}
                </span>
                <span className="font-bold text-slate-900">
                  {confirmedBooking.patientName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {lang === 'bn' ? 'মোবাইল:' : 'Phone:'}
                </span>
                <span className="font-semibold text-slate-800">
                  {confirmedBooking.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {lang === 'bn' ? 'তারিখ:' : 'Date:'}
                </span>
                <span className="font-semibold text-slate-800">
                  {confirmedBooking.preferredDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {lang === 'bn' ? 'প্রদেয় ফি:' : 'Estimated Fee:'}
                </span>
                <span className="font-bold text-teal-700">
                  {confirmedBooking.needsFinancialAid
                    ? lang === 'bn'
                      ? 'বিনামূল্যে (বিশেষ সহায়তা আবেদন)'
                      : 'Free (Financial Aid Requested)'
                    : formatPrice(confirmedBooking.totalSubsidizedPrice, lang)}
                </span>
              </div>
            </div>

            <div className="flex gap-3 no-print">
              <button
                onClick={() => window.print()}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{lang === 'bn' ? 'স্লিপ প্রিন্ট করুন' : 'Print Slip'}</span>
              </button>
              <button
                onClick={handleResetAndClose}
                className="flex-1 py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm cursor-pointer"
              >
                {lang === 'bn' ? 'সম্পন্ন' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
            {/* Selected Tests Summary */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  {lang === 'bn'
                    ? 'নির্বাচিত টেস্টসমূহ'
                    : 'Selected Tests'}
                </span>
                <span className="text-sm font-bold text-teal-700">
                  {needsFinancialAid
                    ? lang === 'bn'
                      ? 'বিনামূল্যে (সহায়তা)'
                      : 'Free (Aid)'
                    : formatPrice(totalSubsidized, lang)}
                </span>
              </div>

              {selectedTests.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {lang === 'bn'
                    ? 'কোনো টেস্ট বাছাই করা হয়নি — সরাসরি প্রাথমিক ডাক্তার/চেকআপ সিরিয়ালের জন্য ফর্ম পূরণ করুন।'
                    : 'No specific test selected — you can still book a general primary checkup.'}
                </p>
              ) : (
                <ul className="space-y-1.5 max-h-32 overflow-y-auto">
                  {selectedTests.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center justify-between text-xs bg-white px-2.5 py-1.5 rounded-lg border border-slate-100"
                    >
                      <span className="font-medium text-slate-800">
                        {lang === 'bn' ? t.nameBn : t.nameEn}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-teal-700">
                          {formatPrice(t.subsidizedPrice, lang)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleTest(t.id)}
                          className="text-rose-500 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'bn' ? 'রোগীর নাম *' : 'Patient Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={lang === 'bn' ? 'যেমন: মো. করিম মিয়া' : 'Full Name'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Phone Number *'}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'bn' ? 'বয়স' : 'Age'}
                </label>
                <input
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={lang === 'bn' ? 'যেমন: ৪৫ বছর' : 'e.g. 45'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'bn' ? 'আসার তারিখ' : 'Preferred Date'}
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {lang === 'bn' ? 'পছন্দের সময়' : 'Preferred Time Slot'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    id: 'morning' as const,
                    bn: 'সকাল (৮–১২)',
                    en: 'Morning (8–12)',
                  },
                  {
                    id: 'afternoon' as const,
                    bn: 'দুপুর (১২–৪)',
                    en: 'Afternoon (12–4)',
                  },
                  {
                    id: 'evening' as const,
                    bn: 'বিকাল (৪–৮)',
                    en: 'Evening (4–8)',
                  },
                ].map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setPreferredSlot(slot.id)}
                    className={`py-2 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      preferredSlot === slot.id
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {lang === 'bn' ? slot.bn : slot.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Financial Aid Checkbox */}
            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 cursor-pointer">
              <input
                type="checkbox"
                checked={needsFinancialAid}
                onChange={(e) => setNeedsFinancialAid(e.target.checked)}
                className="mt-1 w-4 h-4 accent-teal-700 rounded"
              />
              <div className="text-xs">
                <p className="font-bold text-amber-900 flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-amber-700" />
                  {lang === 'bn'
                    ? 'আমি অতি-দরিদ্র / অসহায় — সম্পূর্ণ বিনামূল্যে সেবার আবেদন করছি'
                    : 'I am ultra-poor / in financial hardship — request 100% free waiver'}
                </p>
                <p className="text-amber-800/80 mt-0.5">
                  {lang === 'bn'
                    ? 'আমাদের মানবিক তহবিল থেকে যাচাই সাপেক্ষে সম্পূর্ণ বিনামূল্যে টেস্ট করা হবে।'
                    : 'Covered by our Humanitarian Relief Fund upon quick verification.'}
                </p>
              </div>
            </label>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'bn' ? 'অতিরিক্ত তথ্য / সমস্যার বিবরণ' : 'Symptoms / Notes'}
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'যদি কোনো বিশেষ সমস্যা বা লক্ষণ থাকে লিখুন...'
                    : 'Optional notes or symptoms...'
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              {lang === 'bn'
                ? 'সিরিয়াল নিশ্চিত করুন'
                : 'Confirm Appointment'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
