import { useEffect } from "react"
import { Link } from "react-router"
import { ChevronLeft } from "lucide-react"

import { useProgramDetails } from "../api/use-programs"
import {
  programTypeLabels,
  programsCopy,
} from "../model/copy"

import { ProgramStatusBadge } from "./program-status-badge"
import { ProgramsListError, ProgramsListPending } from "./programs-list-states"

import { cn } from "@/shared/lib/utils"
import { buttonVariants } from "@/shared/ui/button-variants"

type ProgramDetailPageProps = {
  programId: string
}

function formatDates(
  startDate: string | null,
  endDate: string | null,
): string {
  const parts: string[] = []
  if (startDate) {
    parts.push(programsCopy.dateFrom(startDate))
  } else {
    parts.push(programsCopy.dateOpen)
  }
  if (endDate) {
    parts.push(programsCopy.dateUntil(endDate))
  }
  return parts.join(" · ")
}

export function ProgramDetailPage({ programId }: ProgramDetailPageProps) {
  const { data, isPending, isError, refetch } = useProgramDetails(programId)

  useEffect(() => {
    if (isPending) {
      return
    }
    document.title = data
      ? `${data.name} — ${programsCopy.documentTitleDetail}`
      : programsCopy.unknownProgramTitle
  }, [data, isPending])

  if (isPending) {
    return <ProgramsListPending />
  }

  if (isError) {
    return <ProgramsListError onRetry={() => void refetch()} />
  }

  if (!data) {
    return (
      <div className="space-y-6">
        <h1 className="text-start text-[1.75rem] font-semibold leading-[1.35]">
          {programsCopy.unknownProgramTitle}
        </h1>
        <p className="text-muted-foreground">{programsCopy.unknownProgramBody}</p>
        <Link
          to="/programs"
          className={cn(buttonVariants({ size: "lg" }), "min-h-11 inline-flex")}
        >
          {programsCopy.backToList}
        </Link>
      </div>
    )
  }

  const program = data
  const audience =
    program.ageMin != null && program.ageMax != null
      ? programsCopy.audienceRange(program.ageMin, program.ageMax)
      : null

  return (
    <article className="flex min-w-0 max-w-3xl flex-col gap-6">
      <Link
        to="/programs"
        className={cn(
          "inline-flex min-h-11 w-fit items-center gap-2 text-primary underline-offset-4 hover:underline",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        <ChevronLeft aria-hidden className="size-4" />
        {programsCopy.backToList}
      </Link>

      <p className="text-sm text-muted-foreground">
        {programTypeLabels[program.type]}
      </p>

      <h1 className="text-start text-[1.75rem] font-semibold leading-[1.35]">
        {program.id === "prog_wash_homs" ? (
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
      </h1>

      <dl className="grid gap-3 text-sm">
        <div>
          <dt className="text-muted-foreground">{programsCopy.locationLabel}</dt>
          <dd className="text-foreground">{program.location}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{programsCopy.statusLabel}</dt>
          <dd>
            <ProgramStatusBadge status={program.status} />
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{programsCopy.datesLabel}</dt>
          <dd className="text-foreground">
            <bdi dir="ltr">{formatDates(program.startDate, program.endDate)}</bdi>
          </dd>
        </div>
      </dl>

      <section className="space-y-2">
        <h2 className="text-base font-semibold">{programsCopy.descriptionLabel}</h2>
        <p className="text-muted-foreground">{program.description}</p>
      </section>

      {audience ? (
        <section className="space-y-2">
          <h2 className="text-base font-semibold">{programsCopy.audienceLabel}</h2>
          <p className="text-muted-foreground">
            <bdi dir="ltr">{audience}</bdi>
          </p>
        </section>
      ) : null}

      <p className="text-sm text-muted-foreground">{programsCopy.inquiryNote}</p>
    </article>
  )
}