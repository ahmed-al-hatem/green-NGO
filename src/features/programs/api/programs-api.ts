import { defaultProgramsFixture } from "../fixtures/programs"
import {
  ProgramsLoadError,
  type Program,
} from "../model/program"

export const PROGRAMS_SLOW_DELAY_MS = 1500

export type ProgramsScenario =
  | "ready"
  | "loading"
  | "empty"
  | "error"
  | "slow"

export type ProgramsApi = {
  getPrograms: () => Promise<Program[]>
  getProgram: (programId: string) => Promise<Program | null>
  readonly scenario: ProgramsScenario
}

export type CreateProgramsApiOptions = {
  scenario?: ProgramsScenario
  rows?: readonly Program[]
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

export function createProgramsApi(
  options: CreateProgramsApiOptions = {},
): ProgramsApi {
  const scenario = options.scenario ?? "ready"
  const rows = options.rows ?? defaultProgramsFixture

  async function resolveRows(): Promise<Program[]> {
    if (scenario === "loading") {
      return neverSettles()
    }
    if (scenario === "error") {
      throw new ProgramsLoadError()
    }
    if (scenario === "slow") {
      await delay(PROGRAMS_SLOW_DELAY_MS)
    }
    if (scenario === "empty") {
      return []
    }
    return [...rows]
  }

  return {
    scenario,
    async getPrograms() {
      return resolveRows()
    },
    async getProgram(programId: string) {
      const list = await resolveRows()
      return list.find((program) => program.id === programId) ?? null
    },
  }
}

function readScenarioFromEnv(): ProgramsScenario | undefined {
  const value = import.meta.env.VITE_PROGRAMS_SCENARIO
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

export const programsApi = createProgramsApi({
  scenario: readScenarioFromEnv() ?? "ready",
})