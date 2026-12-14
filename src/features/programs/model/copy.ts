import type { ProgramStatus, ProgramType } from "./program"

export const programsCopy = {
  documentTitleList: "البرامج",
  documentTitleDetail: "تفاصيل البرنامج",
  pageTitle: "البرامج",
  demoNote: "البرامج الظاهرة هنا أمثلة. ليست قائمة معتمدة.",
  filterLabel: "مجال التدخل",
  filterAll: "كل المجالات",
  loading: "جارٍ التحميل",
  emptyList: "لا توجد برامج للعرض.",
  emptyFilter: "لا توجد برامج في هذا المجال.",
  showAllTypes: "عرض كل المجالات",
  errorList: "تعذّر تحميل البرامج.",
  retry: "إعادة المحاولة",
  backToList: "العودة إلى البرامج",
  unknownProgramTitle: "البرنامج غير موجود",
  unknownProgramBody:
    "لم نجد برنامجاً بهذا المعرّف. يمكنك العودة إلى قائمة الأمثلة.",
  inquiryNote:
    "للاستفسار عن هذا البرنامج، استخدم قناة التواصل بعد اعتمادها.",
  locationLabel: "المكان",
  statusLabel: "الحالة",
  datesLabel: "التواريخ",
  descriptionLabel: "الوصف",
  audienceLabel: "لمن",
  audienceRange: (min: number, max: number) =>
    `من ${min} إلى ${max} سنة`,
  dateFrom: (iso: string) => `من ${iso}`,
  dateUntil: (iso: string) => `حتى ${iso}`,
  dateOpen: "تاريخ البدء غير محدد بعد",
  viewProgram: (name: string) => `عرض ${name}`,
} as const

export const programTypeLabels: Record<ProgramType, string> = {
  agricultural_development: "التنمية الزراعية",
  economic_empowerment: "التمكين الاقتصادي",
  community_leadership: "القيادة المجتمعية",
  psychosocial_support: "الدعم النفسي والاجتماعي",
  vocational_training: "التدريب المهني",
  entrepreneurship: "ريادة الأعمال",
}

export const programStatusLabels: Record<ProgramStatus, string> = {
  active: "نشط",
  planned: "مخطط",
  completed: "منتهٍ",
}