import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/initialData';
import type {
  BookingRecord,
  CenterSettings,
  Language,
  MedicalTest,
  TestCategory,
} from '../types';
import { formatPrice } from '../utils/format';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  tests: MedicalTest[];
  onAddTest: (test: Omit<MedicalTest, 'id' | 'createdAt'>) => void;
  onUpdateTest: (test: MedicalTest) => void;
  onDeleteTest: (id: string) => void;
  onResetTests: () => void;
  onImportTests: (tests: MedicalTest[]) => void;
  bookings: BookingRecord[];
  onUpdateBookingStatus: (
    id: string,
    status: BookingRecord['status']
  ) => void;
  settings: CenterSettings;
  onUpdateSettings: (settings: CenterSettings) => void;
}

const EMPTY_FORM = {
  nameBn: '',
  nameEn: '',
  category: 'blood' as TestCategory,
  regularPrice: 300,
  subsidizedPrice: 80,
  reportTimeBn: '১ ঘণ্টা',
  reportTimeEn: '1 Hour',
  preparationBn: 'বিশেষ প্রস্তুতির প্রয়োজন নেই',
  preparationEn: 'No special preparation needed',
  descriptionBn: '',
  descriptionEn: '',
  isActive: true,
};

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  lang,
  tests,
  onAddTest,
  onUpdateTest,
  onDeleteTest,
  onResetTests,
  onImportTests,
  bookings,
  onUpdateBookingStatus,
  settings,
  onUpdateSettings,
}) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [activeTab, setActiveTab] = useState<'tests' | 'bookings' | 'settings'>(
    'tests'
  );
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [settingsForm, setSettingsForm] = useState<CenterSettings>(settings);
  const [savedNotice, setSavedNotice] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === settings.adminPin) {
      setIsUnlocked(true);
      setPinError(false);
      setSettingsForm(settings);
    } else {
      setPinError(true);
    }
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const handleStartEdit = (test: MedicalTest) => {
    setEditingId(test.id);
    setForm({
      nameBn: test.nameBn,
      nameEn: test.nameEn,
      category: test.category,
      regularPrice: test.regularPrice,
      subsidizedPrice: test.subsidizedPrice,
      reportTimeBn: test.reportTimeBn,
      reportTimeEn: test.reportTimeEn,
      preparationBn: test.preparationBn,
      preparationEn: test.preparationEn,
      descriptionBn: test.descriptionBn,
      descriptionEn: test.descriptionEn,
      isActive: test.isActive,
    });
    setShowForm(true);
  };

  const handleSaveTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nameBn.trim()) return;

    const payload = {
      ...form,
      nameBn: form.nameBn.trim(),
      nameEn: form.nameEn.trim() || form.nameBn.trim(),
      descriptionBn:
        form.descriptionBn.trim() ||
        'দরিদ্র ও সাধারণ রোগীদের জন্য সাশ্রয়ী প্রাথমিক পরীক্ষা।',
      descriptionEn:
        form.descriptionEn.trim() ||
        'Affordable primary diagnostic test for patients.',
      regularPrice: Math.max(0, Number(form.regularPrice) || 0),
      subsidizedPrice: Math.max(0, Number(form.subsidizedPrice) || 0),
    };

    if (editingId) {
      const existing = tests.find((t) => t.id === editingId);
      if (existing) {
        onUpdateTest({ ...existing, ...payload });
      }
    } else {
      onAddTest(payload);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    flashNotice(lang === 'bn' ? 'টেস্ট সংরক্ষণ হয়েছে!' : 'Test saved!');
  };

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(tests, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `healthcare-tests-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          onImportTests(parsed);
          flashNotice(
            lang === 'bn' ? 'তালিকা ইমপোর্ট হয়েছে!' : 'Catalog imported!'
          );
        }
      } catch {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(settingsForm);
    flashNotice(lang === 'bn' ? 'সেটিংস সংরক্ষিত!' : 'Settings saved!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto no-print">
      <div className="relative w-full max-w-5xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold">
                {lang === 'bn'
                  ? 'অ্যাডমিন প্যানেল — টেস্ট ও সেবা পরিচালনা'
                  : 'Admin Panel — Manage Tests & Bookings'}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === 'bn'
                  ? 'নতুন প্রাথমিক টেস্ট, চেকআপ ও মূল্য যোগ বা পরিবর্তন করুন'
                  : 'Add, edit, or toggle diagnostic tests, prices, and appointments'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PIN Gate */}
        {!isUnlocked ? (
          <form
            onSubmit={handleUnlock}
            className="p-8 sm:p-12 max-w-md mx-auto text-center space-y-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">
              {lang === 'bn' ? 'অ্যাডমিন পিন দিন' : 'Enter Admin PIN'}
            </h4>
            <p className="text-sm text-slate-600">
              {lang === 'bn'
                ? 'নতুন টেস্ট যোগ বা পরিবর্তন করতে পিন কোড দিন। (ডিফল্ট পিন: 1234)'
                : 'Enter the PIN to manage tests and bookings. (Default PIN: 1234)'}
            </p>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="••••"
              autoFocus
              className="w-full text-center tracking-widest text-xl font-bold px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 outline-none"
            />
            {pinError && (
              <p className="text-xs font-semibold text-rose-600">
                {lang === 'bn'
                  ? 'ভুল পিন! অনুগ্রহ করে আবার চেষ্টা করুন।'
                  : 'Incorrect PIN. Please try again.'}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm cursor-pointer"
            >
              {lang === 'bn' ? 'প্রবেশ করুন' : 'Unlock Admin Panel'}
            </button>
          </form>
        ) : (
          <>
            {/* Tabs Bar */}
            <div className="border-b border-slate-200 bg-slate-50 px-6 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex gap-1">
                {[
                  {
                    id: 'tests' as const,
                    bn: `টেস্ট ও পরীক্ষা (${tests.length})`,
                    en: `Tests (${tests.length})`,
                  },
                  {
                    id: 'bookings' as const,
                    bn: `সিরিয়াল (${bookings.length})`,
                    en: `Bookings (${bookings.length})`,
                  },
                  {
                    id: 'settings' as const,
                    bn: 'কেন্দ্রের সেটিংস',
                    en: 'Settings',
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'border-teal-700 text-teal-800 bg-white'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang === 'bn' ? tab.bn : tab.en}
                  </button>
                ))}
              </div>

              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {savedNotice}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {activeTab === 'tests' && (
                <>
                  {/* Action Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={handleStartAdd}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {lang === 'bn'
                          ? 'নতুন টেস্ট / পরীক্ষা যোগ করুন'
                          : 'Add New Test / Checkup'}
                      </span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'ব্যাকআপ (JSON)' : 'Export'}</span>
                      </button>

                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'ইমপোর্ট' : 'Import'}</span>
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".json"
                        onChange={handleImportJson}
                        className="hidden"
                      />

                      <button
                        onClick={() => {
                          if (
                            confirm(
                              lang === 'bn'
                                ? 'ডিফল্ট টেস্ট তালিকায় ফিরে যেতে চান?'
                                : 'Reset to default tests?'
                            )
                          ) {
                            onResetTests();
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-rose-50 text-xs font-semibold text-slate-600 hover:text-rose-700 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'রিসেট' : 'Reset'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Add / Edit Test Form */}
                  {showForm && (
                    <form
                      onSubmit={handleSaveTest}
                      className="rounded-2xl border-2 border-teal-200 bg-teal-50/40 p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900">
                          {editingId
                            ? lang === 'bn'
                              ? 'টেস্টের তথ্য পরিবর্তন করুন'
                              : 'Edit Test'
                            : lang === 'bn'
                              ? 'নতুন প্রাথমিক টেস্ট / পরীক্ষা যোগ করুন'
                              : 'Add New Primary Test'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                          {lang === 'bn' ? 'বন্ধ করুন' : 'Cancel'}
                        </button>
                      </div>

                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn'
                              ? 'টেস্টের নাম (বাংলায়) *'
                              : 'Test Name (Bengali) *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={form.nameBn}
                            onChange={(e) =>
                              setForm({ ...form, nameBn: e.target.value })
                            }
                            placeholder="যেমন: লিভার ফাংশন টেস্ট (SGPT)"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-teal-600"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn'
                              ? 'টেস্টের নাম (ইংরেজিতে)'
                              : 'Test Name (English)'}
                          </label>
                          <input
                            type="text"
                            value={form.nameEn}
                            onChange={(e) =>
                              setForm({ ...form, nameEn: e.target.value })
                            }
                            placeholder="e.g. Liver Function Test (SGPT)"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-teal-600"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                          </label>
                          <select
                            value={form.category}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                category: e.target.value as TestCategory,
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-teal-600"
                          >
                            {(
                              Object.keys(CATEGORY_LABELS) as TestCategory[]
                            ).map((key) => (
                              <option key={key} value={key}>
                                {lang === 'bn'
                                  ? CATEGORY_LABELS[key].bn
                                  : CATEGORY_LABELS[key].en}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn'
                              ? 'সাধারণ বাজার মূল্য (৳)'
                              : 'Regular Price (৳)'}
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={form.regularPrice}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                regularPrice: Number(e.target.value),
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-teal-600"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn'
                              ? 'দরিদ্রদের জন্য কম মূল্য (৳) [০ = ফ্রি]'
                              : 'Subsidized Price (৳) [0 = Free]'}
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={form.subsidizedPrice}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                subsidizedPrice: Number(e.target.value),
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-teal-800 outline-none focus:border-teal-600"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn'
                              ? 'রিপোর্ট প্রদানের সময়'
                              : 'Report Delivery Time'}
                          </label>
                          <input
                            type="text"
                            value={form.reportTimeBn}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                reportTimeBn: e.target.value,
                                reportTimeEn: e.target.value,
                              })
                            }
                            placeholder="যেমন: ১ ঘণ্টা"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-teal-600"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn'
                              ? 'প্রস্তুতি নির্দেশনা'
                              : 'Preparation Note'}
                          </label>
                          <input
                            type="text"
                            value={form.preparationBn}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                preparationBn: e.target.value,
                                preparationEn: e.target.value,
                              })
                            }
                            placeholder="যেমন: খালি পেটে আসতে হবে"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-teal-600"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {lang === 'bn' ? 'সংক্ষিপ্ত বিবরণ' : 'Short Description'}
                          </label>
                          <input
                            type="text"
                            value={form.descriptionBn}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                descriptionBn: e.target.value,
                                descriptionEn: e.target.value,
                              })
                            }
                            placeholder="কেন এই পরীক্ষাটি করা হয়..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-teal-600"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>
                            {editingId
                              ? lang === 'bn'
                                ? 'আপডেট করুন'
                                : 'Update Test'
                              : lang === 'bn'
                                ? 'টেস্ট যোগ করুন'
                                : 'Save New Test'}
                          </span>
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Tests Table */}
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                        <tr>
                          <th className="py-3 px-4 font-bold">
                            {lang === 'bn' ? 'টেস্টের নাম' : 'Test Name'}
                          </th>
                          <th className="py-3 px-4 font-bold">
                            {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                          </th>
                          <th className="py-3 px-4 font-bold">
                            {lang === 'bn' ? 'সাধারণ / আমাদের মূল্য' : 'Reg / Our Fee'}
                          </th>
                          <th className="py-3 px-4 font-bold">
                            {lang === 'bn' ? 'অবস্থা' : 'Status'}
                          </th>
                          <th className="py-3 px-4 font-bold text-right">
                            {lang === 'bn' ? 'অ্যাকশন' : 'Actions'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {tests.map((test) => (
                          <tr key={test.id} className="hover:bg-slate-50/60">
                            <td className="py-3 px-4">
                              <p className="font-bold text-slate-900">
                                {test.nameBn}
                              </p>
                              <p className="text-xs text-slate-400">
                                {test.nameEn}
                              </p>
                            </td>
                            <td className="py-3 px-4 text-xs font-medium text-slate-600">
                              {lang === 'bn'
                                ? CATEGORY_LABELS[test.category].bn
                                : CATEGORY_LABELS[test.category].en}
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-xs text-slate-400 line-through mr-2">
                                {formatPrice(test.regularPrice, lang)}
                              </span>
                              <span className="font-bold text-teal-700">
                                {formatPrice(test.subsidizedPrice, lang)}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <button
                                onClick={() =>
                                  onUpdateTest({
                                    ...test,
                                    isActive: !test.isActive,
                                  })
                                }
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${
                                  test.isActive
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-slate-200 text-slate-600'
                                }`}
                              >
                                {test.isActive ? (
                                  <>
                                    <Eye className="w-3 h-3" />
                                    {lang === 'bn' ? 'চালু' : 'Active'}
                                  </>
                                ) : (
                                  <>
                                    <EyeOff className="w-3 h-3" />
                                    {lang === 'bn' ? 'বন্ধ' : 'Paused'}
                                  </>
                                )}
                              </button>
                            </td>
                            <td className="py-3 px-4 text-right space-x-2">
                              <button
                                onClick={() => handleStartEdit(test)}
                                className="p-1.5 rounded-lg text-slate-600 hover:text-teal-700 hover:bg-teal-50 cursor-pointer"
                                title="Edit"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => onDeleteTest(test.id)}
                                className="p-1.5 rounded-lg text-slate-600 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  {bookings.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 text-sm">
                      {lang === 'bn'
                        ? 'এখনো কোনো অনলাইন সিরিয়াল জমা হয়নি।'
                        : 'No appointments booked yet.'}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {bookings.map((b) => (
                        <div
                          key={b.id}
                          className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4 bg-white"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
                                {b.tokenNumber}
                              </span>
                              <h5 className="font-bold text-slate-900">
                                {b.patientName}
                              </h5>
                              <span className="text-xs text-slate-500">
                                ({b.phone})
                              </span>
                              {b.needsFinancialAid && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                                  {lang === 'bn'
                                    ? 'বিনামূল্যে সহায়তা আবেদন'
                                    : 'Free Aid Request'}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-600">
                              {b.preferredDate} • {b.preferredSlot} •{' '}
                              {formatPrice(b.totalSubsidizedPrice, lang)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={b.status}
                              onChange={(e) =>
                                onUpdateBookingStatus(
                                  b.id,
                                  e.target.value as BookingRecord['status']
                                )
                              }
                              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-slate-50"
                            >
                              <option value="pending">
                                {lang === 'bn' ? 'অপেক্ষমাণ' : 'Pending'}
                              </option>
                              <option value="completed">
                                {lang === 'bn' ? 'সম্পন্ন' : 'Completed'}
                              </option>
                              <option value="cancelled">
                                {lang === 'bn' ? 'বাতিল' : 'Cancelled'}
                              </option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <form
                  onSubmit={handleSaveSettings}
                  className="max-w-2xl space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {lang === 'bn'
                          ? 'কেন্দ্রের নাম (বাংলা)'
                          : 'Center Name (BN)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.centerNameBn}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            centerNameBn: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {lang === 'bn'
                          ? 'কেন্দ্রের নাম (ইংরেজি)'
                          : 'Center Name (EN)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.centerNameEn}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            centerNameEn: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {lang === 'bn' ? 'হেল্পলাইন নম্বর' : 'Helpline Phone'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.helpline}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            helpline: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {lang === 'bn' ? 'অ্যাডমিন পিন' : 'Admin PIN'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.adminPin}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            adminPin: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {lang === 'bn' ? 'ঠিকানা (বাংলা)' : 'Address (BN)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.addressBn}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            addressBn: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {lang === 'bn' ? 'খোলা থাকার সময় (বাংলা)' : 'Hours (BN)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.hoursBn}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            hoursBn: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>
                      {lang === 'bn' ? 'সেটিংস সেভ করুন' : 'Save Settings'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
