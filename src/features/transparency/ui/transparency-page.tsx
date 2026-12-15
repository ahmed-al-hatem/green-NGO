import { useEffect } from "react"

import { transparencyCopy } from "../model/copy"

export function TransparencyPage() {
  useEffect(() => {
    document.title = transparencyCopy.documentTitle
  }, [])

  return (
    <div className="flex min-w-0 flex-col gap-8">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-start text-[1.75rem] font-semibold leading-[1.35]">
          {transparencyCopy.pageTitle}
        </h1>
        <p className="text-start">{transparencyCopy.lead}</p>
      </header>

      <div className="min-h-[12rem] rounded-xl border border-dashed border-border p-6">
        <p className="text-foreground">{transparencyCopy.emptyList}</p>
      </div>
    </div>
  )
}
