import { createElement } from "react"
import { useParams } from "react-router"
import type { RouteObject } from "react-router"

import { ProgramDetailPage } from "./ui/program-detail-page"
import { ProgramsListPage } from "./ui/programs-list-page"

function ProgramDetailRoute() {
  const { programId = "" } = useParams()
  return createElement(ProgramDetailPage, { programId })
}

export const programsRoutes: RouteObject[] = [
  {
    path: "programs",
    children: [
      {
        index: true,
        element: createElement(ProgramsListPage),
      },
      {
        path: ":programId",
        element: createElement(ProgramDetailRoute),
      },
    ],
  },
]