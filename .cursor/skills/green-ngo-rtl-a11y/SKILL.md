---
name: green-ngo-rtl-a11y
description: "Review Arabic-first reading order, lang and dir, CSS logical properties, selective mirroring, bidi isolation, form labels, error announcements, keyboard order, visible focus, contrast, and reduced motion. Use when editing Arabic copy, forms, mixed-direction text, navigation, or layout, and when checking a screen at 360px, 390px, and desktop. WCAG 2.2 AA is the review target, not a compliance claim."
---

# Green NGO RTL and accessibility

Use this skill for Arabic copy, forms, mixed-direction text, navigation, and layout. Visual design choices stay in `DESIGN.md`. This skill checks whether a change is readable and operable in Arabic.

The review target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA. A finished checklist is a review, not a conformance statement. Do not write that the product is WCAG compliant.

## Inputs

- The files or the running screen that changed.
- Sample Arabic copy, including any email, URL, number, or English term.
- Whether the app can be started. If it cannot, review the markup and styles and say the browser pass was not run.

## Steps

1. Read [references/checklist.md](references/checklist.md) and apply every item that the change can affect.
2. Check the document: `lang="ar"` and `dir="rtl"` on `index.html`, and `dir="rtl"` on `DirectionProvider` in `src/main.tsx`. A nested LTR island uses `dir="ltr"` or `<bdi dir="ltr">` on that island only.
3. Prefer logical CSS: `margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`. In Tailwind, `ms-` / `me-` / `ps-` / `pe-` / `start` / `end` / `text-start`. Physical `ml-` / `mr-` / `left-` / `right-` need a reason written in the report.
4. Mirror a chevron that means forward or back. Do not mirror logos, map pins, check marks, or media playback icons.
5. Isolate emails, URLs, phone numbers, and English terms so the Arabic words around them keep their order.
6. Every control has a visible label. An error is in text next to the field and is announced (`aria-invalid`, `aria-describedby`, or a live region). Do not rely on color alone.
7. Tab order matches the visual RTL order. Focus is visible. Honor `prefers-reduced-motion`.
8. Look at 360px, 390px, and 1280px when a browser is available. No horizontal scroll. Primary text and the focus ring meet the contrast pairs in `DESIGN.md` once those tokens are in the UI. Until then, record the colors that are actually on screen.

## Output

Use the report headings in [references/report.md](references/report.md). List failed items with the file or the viewport. List items not checked, and why.

## Acceptance

- The report says "review against WCAG 2.2 AA" and does not say "compliant" or "certified".
- Mixed-direction examples in the change keep Arabic order around LTR islands.
- Keyboard focus is visible, or the report says the running UI was not checked.
- 360px and 390px are both mentioned, even if the result is "not run".
