import { Link } from "react-router"

import { projectsCopy } from "../model/copy"

import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/button"
import { buttonVariants } from "@/shared/ui/button-variants"

export function ProjectsListPending() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[12rem] rounded-xl border border-dashed border-border p-6 text-muted-foreground"
    >
      {projectsCopy.loading}
    </div>
  )
}

export function ProjectsListError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex min-h-[12rem] flex-col items-start gap-4 rounded-xl border border-border bg-card p-6"
    >
      <p className="text-foreground">{projectsCopy.errorList}</p>
      <Button type="button" onClick={onRetry} className="min-h-11">
        {projectsCopy.retry}
      </Button>
    </div>
  )
}

export function ProjectsListEmpty() {
  return (
    <div className="min-h-[12rem] rounded-xl border border-dashed border-border p-6">
      <p className="text-foreground">{projectsCopy.emptyList}</p>
      <Link
        to="/programs"
        className={cn(buttonVariants({ variant: "outline" }), "mt-4 min-h-11")}
      >
        {projectsCopy.emptyNext}
      </Link>
    </div>
  )
}
