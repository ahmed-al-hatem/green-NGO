import { useQuery } from "@tanstack/react-query"

import { projectsApi } from "./projects-api"

const projectsQueryKey = ["projects"] as const

export function useProjectsList() {
  return useQuery({
    queryKey: [...projectsQueryKey, "list", projectsApi.scenario],
    queryFn: () => projectsApi.getProjects(),
    retry: false,
  })
}
