import { getDictionary } from "@/lib/dictionary"

export default function App() {
  const dict = getDictionary("ar")

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <h1 className="text-3xl font-bold">{dict.appTitle}</h1>
    </main>
  )
}
