import { Link } from "react-router"

import { programTypeLabels } from "../model/copy"
import type { Program } from "../model/program"

import { ProgramStatusBadge } from "./program-status-badge"

import { cn } from "@/shared/lib/utils"

type ProgramCardProps = {
  program: Program
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <article className="h-full min-w-0">
      <Link
        to={`/programs/${program.id}`}
        className={cn(
          "flex h-full min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-4",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        <p className="text-sm text-muted-foreground">
          {programTypeLabels[program.type]}
        </p>
        <h2 className="text-start text-[1.25rem] font-semibold leading-[1.45] text-foreground">
          {program.name.includes("WASH") ? (
            <>
              برنامج صيانة مياه{" "}
              <bdi dir="ltr" lang="en" className="font-latin">
                WASH
              </bdi>{" "}
              في حمص
            </>
          ) : (
            program.name
          )}
        </h2>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {program.summary}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="text-muted-foreground">{program.location}</span>
          <ProgramStatusBadge status={program.status} />
        </div>
      </Link>
    </article>
  )
}