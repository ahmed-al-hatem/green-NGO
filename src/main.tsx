import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { DirectionProvider } from "@radix-ui/react-direction"
import { RouterProvider } from "react-router/dom"

import { QueryProvider } from "./app/query-provider"
import { router } from "./app/router"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DirectionProvider dir="rtl">
      <QueryProvider>
        <RouterProvider router={router} />
      </QueryProvider>
    </DirectionProvider>
  </StrictMode>,
)
