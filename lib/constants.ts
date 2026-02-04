// التخصصات الطبية الكاملة
export const specialties = [
  // التخصصات الباطنية
  { key: 'medicine', label: 'الطب الباطني', category: 'باطنية', isPro: false },
  { key: 'cardiology', label: 'أمراض القلب', category: 'باطنية', isPro: false },
  { key: 'neurology', label: 'طب الأعصاب', category: 'باطنية', isPro: false },
  { key: 'pulmonology', label: 'أمراض الصدر والرئة', category: 'باطنية', isPro: true },
  { key: 'gastroenterology', label: 'الجهاز الهضمي', category: 'باطنية', isPro: true },
  { key: 'nephrology', label: 'أمراض الكلى', category: 'باطنية', isPro: true },
  { key: 'endocrinology', label: 'الغدد الصماء والسكري', category: 'باطنية', isPro: true },
  { key: 'hematology', label: 'أمراض الدم', category: 'باطنية', isPro: true },
  { key: 'rheumatology', label: 'الروماتيزم والمناعة', category: 'باطنية', isPro: true },
  { key: 'infectiousDiseases', label: 'الأمراض المعدية', category: 'باطنية', isPro: true },
  { key: 'geriatrics', label: 'طب المسنين', category: 'باطنية', isPro: true },
  
  // التخصصات الجراحية
  { key: 'surgery', label: 'الجراحة العامة', category: 'جراحية', isPro: false },
  { key: 'orthopedics', label: 'جراحة العظام', category: 'جراحية', isPro: true },
  { key: 'neurosurgery', label: 'جراحة الأعصاب', category: 'جراحية', isPro: true },
  { key: 'cardiacSurgery', label: 'جراحة القلب', category: 'جراحية', isPro: true },
  { key: 'plasticSurgery', label: 'الجراحة التجميلية', category: 'جراحية', isPro: true },
  { key: 'urology', label: 'جراحة المسالك البولية', category: 'جراحية', isPro: true },
  { key: 'vascularSurgery', label: 'جراحة الأوعية الدموية', category: 'جراحية', isPro: true },
  { key: 'thoracicSurgery', label: 'جراحة الصدر', category: 'جراحية', isPro: true },
  
  // تخصصات أخرى
  { key: 'pediatrics', label: 'طب الأطفال', category: 'أخرى', isPro: false },
  { key: 'obstetrics', label: 'النساء والتوليد', category: 'أخرى', isPro: true },
  { key: 'psychiatry', label: 'الطب النفسي', category: 'أخرى', isPro: true },
  { key: 'dermatology', label: 'الأمراض الجلدية', category: 'أخرى', isPro: true },
  { key: 'ophthalmology', label: 'طب العيون', category: 'أخرى', isPro: true },
  { key: 'ent', label: 'الأنف والأذن والحنجرة', category: 'أخرى', isPro: true },
  { key: 'radiology', label: 'الأشعة', category: 'أخرى', isPro: true },
  { key: 'anesthesia', label: 'التخدير والعناية المركزة', category: 'أخرى', isPro: true },
  { key: 'emergencyMedicine', label: 'طب الطوارئ', category: 'أخرى', isPro: true },
  { key: 'familyMedicine', label: 'طب الأسرة', category: 'أخرى', isPro: true },
  { key: 'oncology', label: 'علاج الأورام', category: 'أخرى', isPro: true },
  { key: 'pathology', label: 'علم الأمراض', category: 'أخرى', isPro: true },
  { key: 'rehabilitation', label: 'الطب الطبيعي والتأهيل', category: 'أخرى', isPro: true },
  { key: 'dentistry', label: 'طب الأسنان', category: 'أخرى', isPro: true },
  { key: 'nutrition', label: 'التغذية السريرية', category: 'أخرى', isPro: true },
];

// التخصصات المجانية فقط
export const freeSpecialties = specialties.filter(s => !s.isPro);

// التخصصات المميزة فقط
export const proSpecialties = specialties.filter(s => s.isPro);

// الحصول على تخصص بالمفتاح
export function getSpecialtyByKey(key: string) {
  return specialties.find(s => s.key === key);
}

// الحصول على التخصصات حسب الفئة
export function getSpecialtiesByCategory(category: string) {
  return specialties.filter(s => s.category === category);
}

// أنواع الأبحاث
export const researchTypes = [
  { key: 'QUICK', label: 'بحث سريع', description: 'نظرة عامة موجزة عن الموضوع', isPro: false },
  { key: 'DETAILED', label: 'بحث مفصل', description: 'بحث شامل مع مراجع وتحليل', isPro: true },
  { key: 'CLINICAL_STUDY', label: 'دراسة سريرية', description: 'دراسة عشوائية مضبوطة RCT', isPro: true },
  { key: 'CASE_STUDY', label: 'دراسة حالة', description: 'حالة مرضية تفصيلية مع فحوصات', isPro: true },
  { key: 'LITERATURE_REVIEW', label: 'مراجعة أدبية', description: 'مراجعة منهجية للأدبيات', isPro: true },
];

// خطط التسعير
export const pricingPlans = [
  {
    id: 'free',
    name: 'Free',
    nameAr: 'مجاني',
    plan: 'FREE',
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      { text: '5 تخصصات طبية', included: true },
      { text: '3 أبحاث يومياً', included: true },
      { text: 'نتائج مختصرة', included: true },
      { text: 'نتائج مفصلة', included: false },
      { text: 'دراسات سريرية', included: false },
      { text: 'دراسات حالة', included: false },
      { text: 'تصدير PDF', included: false },
      { text: 'سجل الأبحاث', included: false },
      { text: 'دعم فني متميز', included: false },
    ],
    isPopular: false,
  },
  {
    id: 'pro',
    name: 'PRO',
    nameAr: 'احترافي',
    plan: 'PRO',
    priceMonthly: 49,
    priceYearly: 399,
    features: [
      { text: '50+ تخصص طبي', included: true },
      { text: 'أبحاث غير محدودة', included: true },
      { text: 'نتائج مختصرة', included: true },
      { text: 'نتائج مفصلة', included: true },
      { text: 'دراسات سريرية RCT', included: true },
      { text: 'دراسات حالة تفصيلية', included: true },
      { text: 'تصدير PDF', included: true },
      { text: 'سجل أبحاث غير محدود', included: true },
      { text: 'دعم فني متميز', included: true },
    ],
    isPopular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    nameAr: 'المؤسسات',
    plan: 'ENTERPRISE',
    priceMonthly: 199,
    priceYearly: 1599,
    features: [
      { text: 'كل مميزات PRO', included: true },
      { text: 'حسابات متعددة', included: true },
      { text: 'API خاص', included: true },
      { text: 'تخصيص كامل', included: true },
      { text: 'تدريب الفريق', included: true },
      { text: 'مدير حساب مخصص', included: true },
      { text: 'SLA مضمون', included: true },
      { text: 'فواتير مؤسسية', included: true },
      { text: 'دعم على مدار الساعة', included: true },
    ],
    isPopular: false,
  },
];

// حدود الاستخدام
export const usageLimits = {
  FREE: {
    dailySearches: 3,
    specialties: freeSpecialties.length,
    researchTypes: ['QUICK'],
    historyDays: 7,
    maxWordCount: 500,
  },
  PRO: {
    dailySearches: Infinity,
    specialties: specialties.length,
    researchTypes: ['QUICK', 'DETAILED', 'CLINICAL_STUDY', 'CASE_STUDY', 'LITERATURE_REVIEW'],
    historyDays: Infinity,
    maxWordCount: 5000,
  },
  ENTERPRISE: {
    dailySearches: Infinity,
    specialties: specialties.length,
    researchTypes: ['QUICK', 'DETAILED', 'CLINICAL_STUDY', 'CASE_STUDY', 'LITERATURE_REVIEW'],
    historyDays: Infinity,
    maxWordCount: 10000,
  },
};
