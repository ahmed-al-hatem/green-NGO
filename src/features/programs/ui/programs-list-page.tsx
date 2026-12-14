import { useEffect, useState } from "react"

import { useProgramsList } from "../api/use-programs"
import { programsCopy } from "../model/copy"
import { filterProgramsByType } from "../model/program"

import { ProgramCard } from "./program-card"
import {
  ProgramTypeFilter,
  type ProgramTypeFilterValue,
} from "./program-type-filter"
import {
  ProgramsFilterEmpty,
  ProgramsListEmpty,
  ProgramsListError,
  ProgramsListPending,
} from "./programs-list-states"

export function ProgramsListPage() {
  const [typeFilter, setTypeFilter] = useState<ProgramTypeFilterValue>("all")
  const { data, isPending, isError, refetch } = useProgramsList()

  useEffect(() => {
    document.title = programsCopy.documentTitleList
  }, [])

  const programs = data ?? []
  const filtered = filterProgramsByType(programs, typeFilter)

  return (
    <div className="flex min-w-0 flex-col gap-8">
      <header className="space-y-3">
        <h1 className="text-start text-[1.75rem] font-semibold leading-[1.35]">
          {programsCopy.pageTitle}
        </h1>
        <p className="text-sm text-muted-foreground">{programsCopy.demoNote}</p>
      </header>

      <ProgramTypeFilter value={typeFilter} onChange={setTypeFilter} />

      {isPending ? (
        <ProgramsListPending />
      ) : isError ? (
        <ProgramsListError onRetry={() => void refetch()} />
      ) : programs.length === 0 ? (
        <ProgramsListEmpty />
      ) : filtered.length === 0 ? (
        <ProgramsFilterEmpty onShowAll={() => setTypeFilter("all")} />
      ) : (
        <ul className="grid min-w-0 list-none grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program) => (
            <li key={program.id} className="min-w-0">
              <ProgramCard program={program} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}