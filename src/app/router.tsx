import { createBrowserRouter } from "react-router"

import { homeRoutes } from "@/features/home"
import { programsRoutes } from "@/features/programs"
import { projectsRoutes } from "@/features/projects"
import { successStoriesRoutes } from "@/features/success-stories"
import { transparencyRoutes } from "@/features/transparency"

import { AppShell } from "./shell"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      ...homeRoutes,
      ...programsRoutes,
      ...projectsRoutes,
      ...successStoriesRoutes,
      ...transparencyRoutes,
    ],
  },
])
