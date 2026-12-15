export type Locale = "en" | "ar"

export type Dictionary = Record<keyof typeof dictionaries.en, string>

export const dictionaries = {
  en: {
    appTitle: "Green NGO",
    documentTitle: "The organization",
    skipToContent: "Skip to main content",
    orgName: "The organization",
    navHome: "Home",
    navPrograms: "Programs",
    navProjects: "Projects",
    navSuccessStories: "Success stories",
    navTransparency: "Transparency",
    homeTitle: "The organization",
    homeLead:
      "We work in relief and development. Choose a program to read where it runs and how long it lasts.",
    homeProgramsCta: "Explore programs",
    mainNavLabel: "Main",
    footerNote: "Public web interface. Demo content is labeled where it appears.",
  },
  ar: {
    appTitle: "Green NGO",
    documentTitle: "المنظمة",
    skipToContent: "انتقل إلى المحتوى الرئيسي",
    orgName: "المنظمة",
    navHome: "الرئيسية",
    navPrograms: "البرامج",
    navProjects: "المشاريع",
    navSuccessStories: "قصص النجاح",
    navTransparency: "الشفافية",
    homeTitle: "المنظمة",
    homeLead:
      "نعمل في الإغاثة والتنمية. اختر برنامجاً لقراءة مكانه ومدته.",
    homeProgramsCta: "تعرّف على البرامج",
    mainNavLabel: "التنقل الرئيسي",
    footerNote:
      "واجهة ويب عامة. المحتوى التجريبي مُوسوم حيث يظهر.",
  },
} as const

export function getDictionary(locale: Locale = "ar"): Dictionary {
  return dictionaries[locale] ?? dictionaries.ar
}
