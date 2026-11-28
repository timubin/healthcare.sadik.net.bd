export type Language = 'bn' | 'en';

export type TestCategory =
  | 'blood'
  | 'diabetes'
  | 'urine'
  | 'heart'
  | 'checkup'
  | 'maternal';

export interface MedicalTest {
  id: string;
  nameBn: string;
  nameEn: string;
  category: TestCategory;
  regularPrice: number;
  subsidizedPrice: number; // 0 means Free (বিনামূল্যে)
  reportTimeBn: string;
  reportTimeEn: string;
  preparationBn: string;
  preparationEn: string;
  descriptionBn: string;
  descriptionEn: string;
  isActive: boolean;
  isPopular?: boolean;
  createdAt: string;
}

export interface HealthPackage {
  id: string;
  nameBn: string;
  nameEn: string;
  badgeBn: string;
  badgeEn: string;
  regularPrice: number;
  subsidizedPrice: number;
  includedTestsBn: string[];
  includedTestsEn: string[];
}

export interface BookingRecord {
  id: string;
  tokenNumber: string;
  patientName: string;
  phone: string;
  age: string;
  preferredDate: string;
  preferredSlot: 'morning' | 'afternoon' | 'evening';
  needsFinancialAid: boolean;
  notes: string;
  selectedTestIds: string[];
  totalSubsidizedPrice: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface CenterSettings {
  centerNameBn: string;
  centerNameEn: string;
  helpline: string;
  addressBn: string;
  addressEn: string;
  hoursBn: string;
  hoursEn: string;
  adminPin: string;
}
