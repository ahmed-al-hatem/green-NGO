import { createElement } from "react"
import type { RouteObject } from "react-router"

import { HomePage } from "./ui/home-page"

export const homeRoutes: RouteObject[] = [
  {
    index: true,
    element: createElement(HomePage),
  },
]
