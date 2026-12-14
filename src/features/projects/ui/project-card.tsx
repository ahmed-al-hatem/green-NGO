import { projectsCopy } from "../model/copy"
import type { Project } from "../model/project"

function ProjectName({ name }: { name: string }) {
  const parts = name.split(/([A-Za-z][A-Za-z0-9]*)/g)
  if (parts.length === 1) {
    return name
  }

  return parts.map((part, index) =>
    /^[A-Za-z]/.test(part) ? (
      <bdi key={index} dir="ltr" lang="en" className="font-latin">
        {part}
      </bdi>
    ) : (
      <span key={index}>{part}</span>
    ),
  )
}

function ProjectPeriod({ project }: { project: Project }) {
  const { startDate, endDate } = project

  if (!startDate && !endDate) {
    return projectsCopy.periodUnset
  }

  return (
    <>
      {startDate ? (
        <>
          {projectsCopy.dateFromPrefix} <bdi dir="ltr">{startDate}</bdi>
        </>
      ) : null}
      {startDate && endDate ? " " : null}
      {endDate ? (
        <>
          {projectsCopy.dateUntilPrefix} <bdi dir="ltr">{endDate}</bdi>
        </>
      ) : (
        <>
          {". "}
          {projectsCopy.dateOpen}
        </>
      )}
    </>
  )
}

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-4">
      <p className="text-sm text-muted-foreground">{projectsCopy.sampleLabel}</p>
      <h2 className="break-words text-start text-[1.25rem] font-semibold leading-[1.45] text-foreground">
        <ProjectName name={project.name} />
      </h2>
      <p className="break-words text-sm leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
      <dl className="mt-auto grid gap-1 text-sm">
        <div className="flex min-w-0 flex-wrap gap-x-2">
          <dt className="text-muted-foreground">{projectsCopy.locationLabel}</dt>
          <dd className="break-words text-foreground">{project.location}</dd>
        </div>
        <div className="flex min-w-0 flex-wrap gap-x-2">
          <dt className="text-muted-foreground">{projectsCopy.periodLabel}</dt>
          <dd className="break-words text-foreground">
            <ProjectPeriod project={project} />
          </dd>
        </div>
      </dl>
    </article>
  )
}
