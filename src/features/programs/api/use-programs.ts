import { useQuery } from "@tanstack/react-query"

import { programsApi } from "./programs-api"

const programsQueryKey = ["programs"] as const

export function useProgramsList() {
  return useQuery({
    queryKey: [...programsQueryKey, "list", programsApi.scenario],
    queryFn: () => programsApi.getPrograms(),
    retry: false,
  })
}

export function useProgramDetails(programId: string) {
  return useQuery({
    queryKey: [...programsQueryKey, "detail", programId, programsApi.scenario],
    queryFn: () => programsApi.getProgram(programId),
    enabled: programId.length > 0,
    retry: false,
  })
}