import { defaultSuccessStoriesFixture } from "../fixtures/success-stories"
import {
  SuccessStoriesLoadError,
  type SuccessStory,
} from "../model/success-story"

export const SUCCESS_STORIES_SLOW_DELAY_MS = 1500

export type SuccessStoriesScenario =
  | "ready"
  | "loading"
  | "empty"
  | "error"
  | "slow"

export type SuccessStoriesApi = {
  getSuccessStories: () => Promise<SuccessStory[]>
  readonly scenario: SuccessStoriesScenario
}

export type CreateSuccessStoriesApiOptions = {
  scenario?: SuccessStoriesScenario
  rows?: readonly SuccessStory[]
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

export function createSuccessStoriesApi(
  options: CreateSuccessStoriesApiOptions = {},
): SuccessStoriesApi {
  const scenario = options.scenario ?? "ready"
  const rows = options.rows ?? defaultSuccessStoriesFixture

  async function resolveRows(): Promise<SuccessStory[]> {
    if (scenario === "loading") {
      return neverSettles()
    }
    if (scenario === "error") {
      throw new SuccessStoriesLoadError()
    }
    if (scenario === "slow") {
      await delay(SUCCESS_STORIES_SLOW_DELAY_MS)
    }
    if (scenario === "empty") {
      return []
    }
    return [...rows]
  }

  return {
    scenario,
    async getSuccessStories() {
      return resolveRows()
    },
  }
}

function readScenarioFromEnv(): SuccessStoriesScenario | undefined {
  const value = import.meta.env.VITE_SUCCESS_STORIES_SCENARIO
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

export const successStoriesApi = createSuccessStoriesApi({
  scenario: readScenarioFromEnv() ?? "ready",
})
