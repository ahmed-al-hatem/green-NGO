import { createElement } from "react"
import type { RouteObject } from "react-router"

import { TransparencyPage } from "./ui/transparency-page"

export const transparencyRoutes: RouteObject[] = [
  {
    path: "transparency",
    element: createElement(TransparencyPage),
  },
]
