import { Link } from "react-router"

import { getDictionary } from "@/shared/lib/dictionary"
import { cn } from "@/shared/lib/utils"
import { buttonVariants } from "@/shared/ui/button-variants"

export function HomePage() {
  const dict = getDictionary("ar")

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <h1 className="text-start text-[1.75rem] font-bold leading-[1.3] md:text-[2.25rem]">
        {dict.homeTitle}
      </h1>
      <p className="max-w-2xl text-start text-muted-foreground">{dict.homeLead}</p>
      <Link
        to="/programs"
        className={cn(
          buttonVariants({ size: "lg" }),
          "min-h-11 w-full justify-center md:w-auto",
        )}
      >
        {dict.homeProgramsCta}
      </Link>
    </div>
  )
}