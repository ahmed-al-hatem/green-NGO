export type SuccessStory = {
  id: string
  title: string
  summary: string
  field: string
  location: string
  publishedDate: string | null
}

export class SuccessStoriesLoadError extends Error {
  readonly name = "SuccessStoriesLoadError"
}
