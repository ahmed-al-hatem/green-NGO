import { createBrowserRouter } from "react-router"

import { homeRoutes } from "@/features/home"

import { AppShell } from "./shell"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [...homeRoutes],
  },
])
