import type { Project } from "../model/project"

export const defaultProjectsFixture: readonly Project[] = Object.freeze([
  {
    id: "proj_seed_aleppo",
    name: "توزيع بذور تجريبي في حلب",
    summary: "مبادرة قصيرة لعرض شكل البطاقة. لا تصف نشاطاً حقيقياً.",
    location: "حلب",
    startDate: "2026-03-01",
    endDate: "2026-05-31",
  },
  {
    id: "proj_gis_hama",
    name: "مسح حدود GIS في حماة",
    summary:
      "مثال يضع مصطلحاً لاتينياً داخل جملة عربية، مع وصف أطول لاختبار التفاف النص على عرض ضيق دون الخروج عن العمود.",
    location: "حماة",
    startDate: "2026-04-01",
    endDate: null,
  },
  {
    id: "proj_tools_latakia",
    name: "ورشة صيانة أدوات على الساحل",
    summary:
      "نص تجريبي يلتف على الشاشات الضيقة. لا يذكر مستفيدين ولا ميزانية ولا نتيجة أثر.",
    location: "اللاذقية",
    startDate: "2026-06-01",
    endDate: "2026-06-20",
  },
])
