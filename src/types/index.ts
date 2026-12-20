export type Locale = 'fr' | 'en';

export type ThemeMode = 'light' | 'dark';

export type TabId = 'accueil' | 'mes-fiches' | 'assistant' | 'parametres';

export type ProcedureCategory =
  | 'all'
  | 'identite'
  | 'etat-civil'
  | 'justice'
  | 'transport'
  | 'entreprise';

export interface BilingualText {
  fr: string;
  en: string;
}

export interface ProcedureDocument {
  id: string;
  label: BilingualText;
  required: boolean;
}

export interface ProcedureStep {
  order: number;
  title: BilingualText;
  detail: BilingualText;
}

export interface Procedure {
  id: string;
  code: string;
  category: Exclude<ProcedureCategory, 'all'>;
  agency: string;
  title: BilingualText;
  summary: BilingualText;
  officialFeeFcfa: number;
  stampFeeFcfa?: number;
  feeNote: BilingualText;
  delay: BilingualText;
  legalBasis: string;
  whereToApply: BilingualText;
  documents: ProcedureDocument[];
  steps: ProcedureStep[];
  vigilanceNote?: BilingualText;
}

export interface SavedChecklistMap {
  [procedureId: string]: {
    savedAt: string;
    checkedDocIds: string[];
  };
}

export interface AnomalyReport {
  id: string;
  procedureId: string;
  city: string;
  guichet: string;
  issueType: 'fee' | 'delay' | 'refusal' | 'info';
  description: string;
  createdAt: string;
}

export interface AppSettings {
  language: Locale;
  theme: ThemeMode;
  pays: string|null
  onboardingDone: boolean;
  hasHydrated: boolean;
  changeLangue: (language: Locale) => void;
  completeOnboarding: (language: Locale, pays: string) => void;
  setHasHydrated: (v: boolean) => void;
  // notificationsEnabled: boolean;
  // wifiOnlyEnabled: boolean;
  // packSynced: boolean;
  // lastCheckedLabel: string;
  // syncedCount: number;
}
