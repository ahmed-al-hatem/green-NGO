import { defaultProjectsFixture } from "../fixtures/projects"
import { ProjectsLoadError, type Project } from "../model/project"

export const PROJECTS_SLOW_DELAY_MS = 1500

export type ProjectsScenario =
  | "ready"
  | "loading"
  | "empty"
  | "error"
  | "slow"

export type ProjectsApi = {
  getProjects: () => Promise<Project[]>
  readonly scenario: ProjectsScenario
}

export type CreateProjectsApiOptions = {
  scenario?: ProjectsScenario
  rows?: readonly Project[]
}

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms)
  })
}

/** Settled only when the scenario changes; used for deterministic loading UI checks. */
function neverSettles<T>(): Promise<T> {
  return new Promise<T>(() => undefined)
}

export function createProjectsApi(
  options: CreateProjectsApiOptions = {},
): ProjectsApi {
  const scenario = options.scenario ?? "ready"
  const rows = options.rows ?? defaultProjectsFixture

  async function resolveRows(): Promise<Project[]> {
    if (scenario === "loading") {
      return neverSettles()
    }
    if (scenario === "error") {
      throw new ProjectsLoadError()
    }
    if (scenario === "slow") {
      await delay(PROJECTS_SLOW_DELAY_MS)
    }
    if (scenario === "empty") {
      return []
    }
    return [...rows]
  }

  return {
    scenario,
    async getProjects() {
      return resolveRows()
    },
  }
}

function readScenarioFromEnv(): ProjectsScenario | undefined {
  const value = import.meta.env.VITE_PROJECTS_SCENARIO
  if (
    value === "ready" ||
    value === "loading" ||
    value === "empty" ||
    value === "error" ||
    value === "slow"
  ) {
    return value
  }
  return undefined
}

export const projectsApi = createProjectsApi({
  scenario: readScenarioFromEnv() ?? "ready",
})
