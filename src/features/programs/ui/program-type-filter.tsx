import { programTypeLabels, programsCopy } from "../model/copy"
import { programTypes, type ProgramType } from "../model/program"

import { cn } from "@/shared/lib/utils"

export type ProgramTypeFilterValue = ProgramType | "all"

type ProgramTypeFilterProps = {
  value: ProgramTypeFilterValue
  onChange: (value: ProgramTypeFilterValue) => void
}

export function ProgramTypeFilter({ value, onChange }: ProgramTypeFilterProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <label
        htmlFor="program-type-filter"
        className="text-sm font-medium text-foreground"
      >
        {programsCopy.filterLabel}
      </label>
      <select
        id="program-type-filter"
        value={value}
        onChange={(event) => {
          const next = event.target.value
          onChange(next === "all" ? "all" : (next as ProgramType))
        }}
        className={cn(
          "min-h-11 w-full max-w-md rounded-lg border border-border bg-card px-3 text-start",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        <option value="all">{programsCopy.filterAll}</option>
        {programTypes.map((type) => (
          <option key={type} value={type}>
            {programTypeLabels[type]}
          </option>
        ))}
      </select>
    </div>
  )
}