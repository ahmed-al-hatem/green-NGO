/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PROGRAMS_SCENARIO?:
    | "ready"
    | "loading"
    | "empty"
    | "error"
    | "slow"
  readonly VITE_PROJECTS_SCENARIO?:
    | "ready"
    | "loading"
    | "empty"
    | "error"
    | "slow"
  readonly VITE_SUCCESS_STORIES_SCENARIO?:
    | "ready"
    | "loading"
    | "empty"
    | "error"
    | "slow"
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}