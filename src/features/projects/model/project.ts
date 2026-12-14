export type Project = {
  id: string
  name: string
  summary: string
  location: string
  startDate: string | null
  endDate: string | null
}

export class ProjectsLoadError extends Error {
  readonly name = "ProjectsLoadError"
}
