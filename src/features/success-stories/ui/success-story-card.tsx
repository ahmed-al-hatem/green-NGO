import { successStoriesCopy } from "../model/copy"
import type { SuccessStory } from "../model/success-story"

function StoryTitle({ title }: { title: string }) {
  const parts = title.split(/([A-Za-z][A-Za-z0-9]*)/g)
  if (parts.length === 1) {
    return title
  }

  return parts.map((part, index) =>
    /^[A-Za-z]/.test(part) ? (
      <bdi key={index} dir="ltr" lang="en" className="font-latin">
        {part}
      </bdi>
    ) : (
      <span key={index}>{part}</span>
    ),
  )
}

type SuccessStoryCardProps = {
  story: SuccessStory
}

export function SuccessStoryCard({ story }: SuccessStoryCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-4">
      <p className="text-sm text-muted-foreground">
        {successStoriesCopy.sampleLabel}
      </p>
      <h2 className="break-words text-start text-[1.25rem] font-semibold leading-[1.45] text-foreground">
        <StoryTitle title={story.title} />
      </h2>
      <p className="break-words text-sm leading-relaxed text-muted-foreground">
        {story.summary}
      </p>
      <dl className="mt-auto grid gap-1 text-sm">
        <div className="flex min-w-0 flex-wrap gap-x-2">
          <dt className="text-muted-foreground">
            {successStoriesCopy.fieldLabel}
          </dt>
          <dd className="break-words text-foreground">{story.field}</dd>
        </div>
        <div className="flex min-w-0 flex-wrap gap-x-2">
          <dt className="text-muted-foreground">
            {successStoriesCopy.locationLabel}
          </dt>
          <dd className="break-words text-foreground">{story.location}</dd>
        </div>
        <div className="flex min-w-0 flex-wrap gap-x-2">
          <dt className="text-muted-foreground">
            {successStoriesCopy.dateLabel}
          </dt>
          <dd className="break-words text-foreground">
            {story.publishedDate ? (
              <bdi dir="ltr">{story.publishedDate}</bdi>
            ) : (
              successStoriesCopy.dateUnset
            )}
          </dd>
        </div>
      </dl>
    </article>
  )
}
