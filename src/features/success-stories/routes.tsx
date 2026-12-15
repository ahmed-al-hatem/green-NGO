import { createElement } from "react"
import type { RouteObject } from "react-router"

import { SuccessStoriesListPage } from "./ui/success-stories-list-page"

export const successStoriesRoutes: RouteObject[] = [
  {
    path: "success-stories",
    element: createElement(SuccessStoriesListPage),
  },
]
