import { useEffect, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { BookingModal } from './components/BookingModal';
import { Hero } from './components/Hero';
import { HowItWorksFooter } from './components/HowItWorksFooter';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { TestCatalog } from './components/TestCatalog';
import {
  DEFAULT_CENTER_SETTINGS,
  INITIAL_PACKAGES,
  INITIAL_TESTS,
} from './data/initialData';
import type {
  BookingRecord,
  CenterSettings,
  HealthPackage,
  Language,
  MedicalTest,
} from './types';

const STORAGE_KEYS = {
  TESTS: 'sadik_healthcare_tests_v1',
  BOOKINGS: 'sadik_healthcare_bookings_v1',
  SETTINGS: 'sadik_healthcare_settings_v1',
  LANG: 'sadik_healthcare_lang_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [lang, setLang] = useState<Language>(() =>
    loadFromStorage<Language>(STORAGE_KEYS.LANG, 'bn')
  );
  const [tests, setTests] = useState<MedicalTest[]>(() =>
    loadFromStorage<MedicalTest[]>(STORAGE_KEYS.TESTS, INITIAL_TESTS)
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadFromStorage<BookingRecord[]>(STORAGE_KEYS.BOOKINGS, [])
  );
  const [settings, setSettings] = useState<CenterSettings>(() =>
    loadFromStorage<CenterSettings>(
      STORAGE_KEYS.SETTINGS,
      DEFAULT_CENTER_SETTINGS
    )
  );

  const [selectedTestIds, setSelectedTestIds] = useState<string[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(tests));
  }, [tests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  const handleToggleTest = (id: string) => {
    setSelectedTestIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBookPackage = (pkg: HealthPackage) => {
    // Select matching tests or open booking directly
    if (pkg.id === 'pkg-basic') {
      setSelectedTestIds(['test-cbc', 'test-rbs', 'test-urine-re', 'test-bp-check']);
    } else if (pkg.id === 'pkg-diabetes') {
      setSelectedTestIds(['test-fbs', 'test-creatinine', 'test-urine-re']);
    } else if (pkg.id === 'pkg-maternal') {
      setSelectedTestIds(['test-hb', 'test-blood-group', 'test-pregnancy']);
    }
    setIsBookingOpen(true);
  };

  const handleCreateBooking = (
    data: Omit<BookingRecord, 'id' | 'tokenNumber' | 'status' | 'createdAt'>
  ): BookingRecord => {
    const tokenNum = `SH-${String(bookings.length + 101)}`;
    const newRecord: BookingRecord = {
      ...data,
      id: `bk-${Date.now()}`,
      tokenNumber: tokenNum,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const handleAddTest = (newTest: Omit<MedicalTest, 'id' | 'createdAt'>) => {
    const created: MedicalTest = {
      ...newTest,
      id: `test-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setTests((prev) => [created, ...prev]);
  };

  const handleUpdateTest = (updated: MedicalTest) => {
    setTests((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const handleDeleteTest = (id: string) => {
    setTests((prev) => prev.filter((t) => t.id !== id));
    setSelectedTestIds((prev) => prev.filter((item) => item !== id));
  };

  const handleUpdateBookingStatus = (
    id: string,
    status: BookingRecord['status']
  ) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const activeTestsCount = tests.filter((t) => t.isActive).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF9] text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
        selectedCount={selectedTestIds.length}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        settings={settings}
      />

      <main className="flex-1">
        <Hero
          lang={lang}
          activeTestsCount={activeTestsCount}
          onOpenBooking={() => setIsBookingOpen(true)}
        />

        <TestCatalog
          lang={lang}
          tests={tests}
          selectedTestIds={selectedTestIds}
          onToggleTest={handleToggleTest}
          onOpenBooking={() => setIsBookingOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <PackagesSection
          lang={lang}
          packages={INITIAL_PACKAGES}
          onBookPackage={handleBookPackage}
        />

        <HowItWorksFooter
          lang={lang}
          settings={settings}
          onOpenBooking={() => setIsBookingOpen(true)}
        />
      </main>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        lang={lang}
        tests={tests}
        selectedTestIds={selectedTestIds}
        onToggleTest={handleToggleTest}
        onClearSelected={() => setSelectedTestIds([])}
        onCreateBooking={handleCreateBooking}
        settings={settings}
      />

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        lang={lang}
        tests={tests}
        onAddTest={handleAddTest}
        onUpdateTest={handleUpdateTest}
        onDeleteTest={handleDeleteTest}
        onResetTests={() => setTests(INITIAL_TESTS)}
        onImportTests={(imported) => setTests(imported)}
        bookings={bookings}
        onUpdateBookingStatus={handleUpdateBookingStatus}
        settings={settings}
        onUpdateSettings={setSettings}
      />
    </div>
  );
}

export default App;
