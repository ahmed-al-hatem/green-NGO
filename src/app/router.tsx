import { createBrowserRouter } from "react-router"

import { homeRoutes } from "@/features/home"
import { programsRoutes } from "@/features/programs"

import { AppShell } from "./shell"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [...homeRoutes, ...programsRoutes],
  },
])
