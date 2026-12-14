import { programsCopy } from "../model/copy"

import { Button } from "@/shared/ui/button"

type ProgramsListStatesProps = {
  isLoading: boolean
  isError: boolean
  isEmpty: boolean
  onRetry: () => void
}

export function ProgramsListPending() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[12rem] rounded-xl border border-dashed border-border p-6 text-muted-foreground"
    >
      {programsCopy.loading}
    </div>
  )
}

export function ProgramsListError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex min-h-[12rem] flex-col items-start gap-4 rounded-xl border border-border bg-card p-6"
    >
      <p className="text-foreground">{programsCopy.errorList}</p>
      <Button type="button" onClick={onRetry} className="min-h-11">
        {programsCopy.retry}
      </Button>
    </div>
  )
}

export function ProgramsListEmpty({ onShowAll }: { onShowAll?: () => void }) {
  return (
    <div className="min-h-[12rem] rounded-xl border border-dashed border-border p-6">
      <p className="text-foreground">{programsCopy.emptyList}</p>
      {onShowAll ? (
        <Button
          type="button"
          variant="outline"
          className="mt-4 min-h-11"
          onClick={onShowAll}
        >
          {programsCopy.showAllTypes}
        </Button>
      ) : null}
    </div>
  )
}

export function ProgramsFilterEmpty({ onShowAll }: { onShowAll: () => void }) {
  return (
    <div className="min-h-[12rem] rounded-xl border border-dashed border-border p-6">
      <p className="text-foreground">{programsCopy.emptyFilter}</p>
      <Button
        type="button"
        variant="outline"
        className="mt-4 min-h-11"
        onClick={onShowAll}
      >
        {programsCopy.showAllTypes}
      </Button>
    </div>
  )
}

export function ProgramsListStates({
  isLoading,
  isError,
  isEmpty,
  onRetry,
}: ProgramsListStatesProps) {
  if (isLoading) {
    return <ProgramsListPending />
  }
  if (isError) {
    return <ProgramsListError onRetry={onRetry} />
  }
  if (isEmpty) {
    return <ProgramsListEmpty />
  }
  return null
}