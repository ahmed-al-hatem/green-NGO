import type { Dictionary } from "@/shared/lib/dictionary"

export type PublicNavItem = {
  to: string
  labelKey: keyof Dictionary
  end?: boolean
}

export const publicNavItems: PublicNavItem[] = [
  {
    to: "/",
    labelKey: "navHome",
    end: true,
  },
  {
    to: "/programs",
    labelKey: "navPrograms",
  },
  {
    to: "/projects",
    labelKey: "navProjects",
  },
  {
    to: "/success-stories",
    labelKey: "navSuccessStories",
  },
  {
    to: "/transparency",
    labelKey: "navTransparency",
  },
]
