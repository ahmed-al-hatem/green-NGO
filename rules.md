# Project Rules & Guidelines

## General Principles
- **No Hard-coded Values:** Use constants, props, or environment variables.
- **DRY (Don't Repeat Yourself):** If you copy-paste code twice, abstract it into a reusable component or function.
- **Small Components:** One component = one responsibility. Keep files focused and concise.
- **Meaningful Naming:** Use clear, descriptive names for variables, functions, and components.

## Architecture
- **Clean Architecture:** Separate UI components, API calls, and business logic (hooks) into different files and directories (e.g., `src/components`, `src/api`, `src/hooks`).

## Shadcn UI Guidelines
- Follow the rules defined in `.agents/skills/shadcn/SKILL.md`.
- **Compose, don't reinvent:** Use existing UI components before building custom ones.
- **Use semantic colors:** e.g., `bg-primary`, `text-muted-foreground`.
- **Forms:** Use `FieldGroup`, `Field`, `InputGroup` components properly instead of raw divs.
- **Icons:** Use the `data-icon` attribute for icons inside buttons, and avoid explicit scaling classes like `size-4` directly on icons within components.
- **Check Registries First:** Always use `npx shadcn@latest search` and read docs before modifying UI parts manually.

## Localization (i18n) & RTL
- The default direction is `rtl` and the default language is `ar`.
- The `index.html` tag must have `dir="rtl"` and `lang="ar"`.
- The app must be wrapped with `<DirectionProvider direction="rtl">`.
- Typography is powered by Google Fonts: `Noto Sans Arabic Variable` using `@fontsource-variable/noto-sans-arabic`.
- All text strings must be externalized to an i18n dictionary file, mapping English keys to Arabic values (e.g., `src/shared/lib/dictionary.ts`).
