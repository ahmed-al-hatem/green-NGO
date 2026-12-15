import { useQuery } from "@tanstack/react-query"

import { successStoriesApi } from "./success-stories-api"

const successStoriesQueryKey = ["success-stories"] as const

export function useSuccessStoriesList() {
  return useQuery({
    queryKey: [
      ...successStoriesQueryKey,
      "list",
      successStoriesApi.scenario,
    ],
    queryFn: () => successStoriesApi.getSuccessStories(),
    retry: false,
  })
}
