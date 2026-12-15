import { Link } from "react-router"

import { successStoriesCopy } from "../model/copy"

import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/button"
import { buttonVariants } from "@/shared/ui/button-variants"

export function SuccessStoriesListPending() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[12rem] rounded-xl border border-dashed border-border p-6 text-muted-foreground"
    >
      {successStoriesCopy.loading}
    </div>
  )
}

export function SuccessStoriesListError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex min-h-[12rem] flex-col items-start gap-4 rounded-xl border border-border bg-card p-6"
    >
      <p className="text-foreground">{successStoriesCopy.errorList}</p>
      <Button type="button" onClick={onRetry} className="min-h-11">
        {successStoriesCopy.retry}
      </Button>
    </div>
  )
}

export function SuccessStoriesListEmpty() {
  return (
    <div className="min-h-[12rem] rounded-xl border border-dashed border-border p-6">
      <p className="text-foreground">{successStoriesCopy.emptyList}</p>
      <Link
        to="/programs"
        className={cn(buttonVariants({ variant: "outline" }), "mt-4 min-h-11")}
      >
        {successStoriesCopy.emptyNext}
      </Link>
    </div>
  )
}
