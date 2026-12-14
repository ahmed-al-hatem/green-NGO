// A simple dictionary to manage English and Arabic terms
// This avoids hardcoding strings into components.

export type Locale = "en" | "ar";

// Define the shape of our dictionary based on the english keys
export type Dictionary = Record<keyof typeof dictionaries.en, string>;

export const dictionaries = {
  en: {
    hello: "Hello",
    welcome: "Welcome to Green NGO",
    appTitle: "Green NGO",
  },
  ar: {
    hello: "مرحباً",
    welcome: "مرحباً بكم في منظمة البيئة الخضراء (Green NGO)",
    appTitle: "Green NGO",
  },
} as const;

// A simple hook to get the current dictionary (currently static, can be made reactive later)
export function getDictionary(locale: Locale = "ar"): Dictionary {
  return dictionaries[locale] ?? dictionaries.ar;
}
