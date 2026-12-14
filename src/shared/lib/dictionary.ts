export type Locale = "en" | "ar"

export type Dictionary = Record<keyof typeof dictionaries.en, string>

export const dictionaries = {
  en: {
    appTitle: "Green NGO",
    documentTitle: "The organization",
    skipToContent: "Skip to main content",
    orgName: "The organization",
    navHome: "Home",
    mainNavLabel: "Main",
    footerNote: "Public web interface.",
  },
  ar: {
    appTitle: "Green NGO",
    documentTitle: "المنظمة",
    skipToContent: "انتقل إلى المحتوى الرئيسي",
    orgName: "المنظمة",
    navHome: "الرئيسية",
    mainNavLabel: "التنقل الرئيسي",
    footerNote: "واجهة ويب عامة.",
  },
} as const

export function getDictionary(locale: Locale = "ar"): Dictionary {
  return dictionaries[locale] ?? dictionaries.ar
}
