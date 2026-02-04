// أنواع TypeScript للمشروع

// نوع المستخدم
export interface User {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  image: string | null;
  role: 'USER' | 'ADMIN' | 'MODERATOR';
  plan: 'FREE' | 'PRO' | 'ENTERPRISE';
  planExpiresAt: Date | null;
  createdAt: Date;
}

// نوع البحث الطبي
export interface Research {
  id: string;
  userId: string;
  title: string;
  topic: string;
  specialty: string;
  researchType: ResearchType;
  content: ResearchContent;
  wordCount: number | null;
  createdAt: Date;
  updatedAt: Date;
}

// أنواع الأبحاث
export type ResearchType = 
  | 'QUICK'
  | 'DETAILED'
  | 'CLINICAL_STUDY'
  | 'CASE_STUDY'
  | 'LITERATURE_REVIEW';

// محتوى البحث
export interface ResearchContent {
  introduction?: string;
  methodology?: string;
  results?: string;
  discussion?: string;
  conclusion?: string;
  references?: string[];
  clinicalStudy?: ClinicalStudy;
  caseStudy?: CaseStudy;
}

// دراسة سريرية
export interface ClinicalStudy {
  objective: string;
  studyDesign: string;
  participants: number;
  duration: string;
  inclusionCriteria: string[];
  exclusionCriteria: string[];
  interventions: string[];
  outcomes: {
    primary: string[];
    secondary: string[];
  };
  results: {
    efficacy: string[];
    safety: string[];
  };
  statisticalAnalysis: string;
}

// دراسة حالة
export interface CaseStudy {
  patientInfo: {
    age: number;
    gender: string;
    occupation: string;
    chiefComplaint: string;
  };
  vitalSigns: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  };
  history: string[];
  examination: string[];
  investigations: string[];
  diagnosis: string[];
  treatment: string[];
  followUp: string[];
  outcome: string;
}

// نوع الدفع
export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
  provider: string;
  plan: 'FREE' | 'PRO' | 'ENTERPRISE';
  periodMonths: number;
  createdAt: Date;
}

// نوع التخصص الطبي
export interface Specialty {
  key: string;
  label: string;
  labelEn?: string;
  icon?: string;
  color?: string;
  category?: string;
  isPro?: boolean;
}

// نوع خطة التسعير
export interface PricingPlan {
  id: string;
  name: string;
  nameAr: string;
  plan: 'FREE' | 'PRO' | 'ENTERPRISE';
  priceMonthly: number;
  priceYearly: number;
  features: PlanFeature[];
  isPopular: boolean;
}

export interface PlanFeature {
  text: string;
  included: boolean;
}

// نوع إحصائيات الاستخدام
export interface UsageStats {
  userId: string;
  date: Date;
  searches: number;
}

// نوع الإشعار
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

// نوع استجابة API
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// نوع طلب البحث
export interface ResearchRequest {
  topic: string;
  specialty: string;
  researchType: ResearchType;
  options?: {
    wordCount?: number;
    includeReferences?: boolean;
    language?: 'ar' | 'en';
  };
}

// نوع إعدادات المستخدم
export interface UserSettings {
  language: 'ar' | 'en';
  theme: 'light' | 'dark' | 'system';
  emailNotifications: boolean;
  smsNotifications: boolean;
}
