import { useEffect } from "react"

import { useSuccessStoriesList } from "../api/use-success-stories"
import { successStoriesCopy } from "../model/copy"

import {
  SuccessStoriesListEmpty,
  SuccessStoriesListError,
  SuccessStoriesListPending,
} from "./success-stories-list-states"
import { SuccessStoryCard } from "./success-story-card"

export function SuccessStoriesListPage() {
  const { data, isPending, isError, refetch } = useSuccessStoriesList()

  useEffect(() => {
    document.title = successStoriesCopy.documentTitleList
  }, [])

  const stories = data ?? []

  return (
    <div className="flex min-w-0 flex-col gap-8">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-start text-[1.75rem] font-semibold leading-[1.35]">
          {successStoriesCopy.pageTitle}
        </h1>
        <p className="text-start">{successStoriesCopy.lead}</p>
        <p className="text-sm text-muted-foreground">
          {successStoriesCopy.demoNote}
        </p>
      </header>

      {isPending ? (
        <SuccessStoriesListPending />
      ) : isError ? (
        <SuccessStoriesListError onRetry={() => void refetch()} />
      ) : stories.length === 0 ? (
        <SuccessStoriesListEmpty />
      ) : (
        <ul className="grid min-w-0 list-none grid-cols-1 gap-4 md:grid-cols-2">
          {stories.map((story) => (
            <li key={story.id} className="min-w-0">
              <SuccessStoryCard story={story} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
