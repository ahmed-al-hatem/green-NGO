import { getDictionary } from "@/shared/lib/dictionary"

export function HomePage() {
  const dict = getDictionary("ar")

  return (
    <h1 className="text-start text-[1.75rem] font-bold leading-[1.3] md:text-[2.25rem]">
      <bdi dir="ltr" lang="en" className="font-latin">
        {dict.appTitle}
      </bdi>
    </h1>
  )
}
