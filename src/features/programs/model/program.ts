export const programTypes = [
  "agricultural_development",
  "economic_empowerment",
  "community_leadership",
  "psychosocial_support",
  "vocational_training",
  "entrepreneurship",
] as const

export type ProgramType = (typeof programTypes)[number]

export const programStatuses = ["active", "planned", "completed"] as const

export type ProgramStatus = (typeof programStatuses)[number]

export type Program = {
  id: string
  name: string
  summary: string
  description: string
  type: ProgramType
  location: string
  status: ProgramStatus
  startDate: string | null
  endDate: string | null
  ageMin: number | null
  ageMax: number | null
}

export class ProgramsLoadError extends Error {
  readonly name = "ProgramsLoadError"
}

export function isProgramType(value: string): value is ProgramType {
  return (programTypes as readonly string[]).includes(value)
}

export function filterProgramsByType(
  programs: Program[],
  type: ProgramType | "all",
): Program[] {
  if (type === "all") {
    return programs
  }
  return programs.filter((program) => program.type === type)
}