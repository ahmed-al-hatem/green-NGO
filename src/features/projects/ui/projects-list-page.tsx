import { useEffect } from "react"

import { useProjectsList } from "../api/use-projects"
import { projectsCopy } from "../model/copy"

import { ProjectCard } from "./project-card"
import {
  ProjectsListEmpty,
  ProjectsListError,
  ProjectsListPending,
} from "./projects-list-states"

export function ProjectsListPage() {
  const { data, isPending, isError, refetch } = useProjectsList()

  useEffect(() => {
    document.title = projectsCopy.documentTitleList
  }, [])

  const projects = data ?? []

  return (
    <div className="flex min-w-0 flex-col gap-8">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-start text-[1.75rem] font-semibold leading-[1.35]">
          {projectsCopy.pageTitle}
        </h1>
        <p className="text-start">{projectsCopy.distinction}</p>
        <p className="text-sm text-muted-foreground">{projectsCopy.demoNote}</p>
      </header>

      {isPending ? (
        <ProjectsListPending />
      ) : isError ? (
        <ProjectsListError onRetry={() => void refetch()} />
      ) : projects.length === 0 ? (
        <ProjectsListEmpty />
      ) : (
        <ul className="grid min-w-0 list-none grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} className="min-w-0">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
