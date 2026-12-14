import { useEffect } from "react"
import { NavLink, Outlet, useLocation } from "react-router"

import { getDictionary } from "@/shared/lib/dictionary"
import { cn } from "@/shared/lib/utils"

import { publicNavItems } from "./public-nav"

export function AppShell() {
  const dict = getDictionary("ar")
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === "/") {
      document.title = dict.documentTitle
    }
  }, [dict.documentTitle, pathname])

  return (
    <div className="flex min-h-screen min-w-0 flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className={cn(
          "sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:start-4 focus-visible:top-4 focus-visible:z-50",
          "focus-visible:inline-flex focus-visible:min-h-11 focus-visible:items-center focus-visible:rounded-lg",
          "focus-visible:bg-foreground focus-visible:px-4 focus-visible:text-background",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        {dict.skipToContent}
      </a>

      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 md:px-8">
          <NavLink
            to="/"
            end
            className="inline-flex min-h-11 min-w-11 items-center text-start text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {dict.orgName}
          </NavLink>
          <nav aria-label={dict.mainNavLabel} className="min-w-0 max-w-full">
            <ul className="flex flex-wrap items-center gap-1">
              {publicNavItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        "inline-flex min-h-11 items-center px-3 text-start",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "font-medium text-foreground"
                          : "text-muted-foreground",
                      )
                    }
                  >
                    {dict[item.labelKey]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl min-w-0 flex-1 px-4 py-8 text-start md:px-8 md:py-12"
      >
        <Outlet />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl min-w-0 px-4 py-6 text-start text-sm text-muted-foreground md:px-8">
          <p>{dict.footerNote}</p>
        </div>
      </footer>
    </div>
  )
}
