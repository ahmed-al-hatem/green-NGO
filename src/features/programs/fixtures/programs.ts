import type { Program } from "../model/program"

export const defaultProgramsFixture: readonly Program[] = Object.freeze([
  {
    id: "prog_agri_aleppo",
    name: "التدريب الزراعي في حلب",
    summary: "جلسات تعريف بالممارسات الزراعية في بيئة تجريبية.",
    description:
      "وصف قصير لبرنامج غير حقيقي يوضح كيف تظهر التفاصيل على الصفحة. لا يصف حالة حقيقية ولا جهة معتمدة.",
    type: "agricultural_development",
    location: "حلب",
    status: "active",
    startDate: "2026-03-01",
    endDate: "2026-08-31",
    ageMin: 18,
    ageMax: 35,
  },
  {
    id: "prog_wash_homs",
    name: "برنامج صيانة مياه WASH في حمص",
    summary:
      "محتوى تجريبي يربط مصطلحاً إنجليزياً داخل جملة عربية لاختبار الاتجاه المختلط.",
    description:
      "هذا البرنامج مثال فقط. المصطلح WASH يبقى منفصلاً عن اتجاه الجملة العربية ولا يشير إلى مشروع فعلي.",
    type: "vocational_training",
    location: "حمص",
    status: "planned",
    startDate: null,
    endDate: "2026-11-30",
    ageMin: null,
    ageMax: null,
  },
  {
    id: "prog_leadership_latakia",
    name: "ورش القيادة المجتمعية على الساحل",
    summary:
      "نص تجريبي أطول قليلاً لاختبار التفاف الأسطر على شاشات ضيقة دون تمرير أفقي غير مقصود من عناصر البطاقة.",
    description:
      "وصف تجريبي للقراءة فقط. لا يتضمن أرقام أثر أو ميزانية أو أسماء مستفيدين.",
    type: "community_leadership",
    location: "اللاذقية",
    status: "completed",
    startDate: "2025-09-01",
    endDate: "2026-01-15",
    ageMin: 20,
    ageMax: 45,
  },
])