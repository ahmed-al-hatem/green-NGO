import { createElement } from "react"
import type { RouteObject } from "react-router"

import { ProjectsListPage } from "./ui/projects-list-page"

export const projectsRoutes: RouteObject[] = [
  {
    path: "projects",
    element: createElement(ProjectsListPage),
  },
]
