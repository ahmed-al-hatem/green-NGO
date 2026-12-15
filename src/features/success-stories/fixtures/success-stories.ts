import type { SuccessStory } from "../model/success-story"

export const defaultSuccessStoriesFixture: readonly SuccessStory[] =
  Object.freeze([
    {
      id: "story_agri_aleppo",
      title: "نموذج عرض لقصة تدريبية في حلب",
      summary:
        "معاينة نصية قصيرة لشكل بطاقة القصة. لا تمثل شخصاً حقيقياً ولا شهادة ولا نتيجة أثر.",
      field: "التنمية الزراعية",
      location: "حلب",
      publishedDate: "2026-03-15",
    },
    {
      id: "story_wash_homs",
      title: "مثال لمعاينة WASH في حمص",
      summary:
        "مثال يضع مصطلحاً لاتينياً داخل جملة عربية مع وصف أطول لاختبار التفاف النص على الشاشات الضيقة دون خروج عن العمود.",
      field: "المياه والإصحاح",
      location: "حمص",
      publishedDate: null,
    },
    {
      id: "story_vocational_latakia",
      title: "معاينة لنشاط مهني على الساحل",
      summary:
        "نص توضيحي تجريبي لعرض بنية البطاقة فقط. لا يذكر أسماء أشخاص ولا أرقام مستفيدين ولا نتائج غير موثقة.",
      field: "التدريب المهني",
      location: "اللاذقية",
      publishedDate: "2026-05-10",
    },
  ])
