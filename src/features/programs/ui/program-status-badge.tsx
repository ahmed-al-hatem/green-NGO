import { programStatusLabels } from "../model/copy"
import type { ProgramStatus } from "../model/program"

import { cn } from "@/shared/lib/utils"

type ProgramStatusBadgeProps = {
  status: ProgramStatus
  className?: string
}

export function ProgramStatusBadge({
  status,
  className,
}: ProgramStatusBadgeProps) {
  const label = programStatusLabels[status]
  const isPlanned = status === "planned"

  return (
    <span
      className={cn(
        "text-sm",
        isPlanned ? "text-accent" : "text-muted-foreground",
        className,
      )}
    >
      {label}
    </span>
  )
}