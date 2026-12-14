# RTL and accessibility checklist

Target: WCAG 2.2 AA. This list is a manual review aid. Completing it does not certify the product.

## Language and order

- `html` has `lang="ar"` and `dir="rtl"`, unless the screen is an explicit LTR document.
- Headings start at `h1` and do not skip levels for styling.
- The first content in the reading order is the start of the Arabic sentence, which appears on the right.
- A page that is mostly Arabic does not center every block as if it were a Latin poster.

## Logical layout

- Spacing and alignment use logical properties or logical Tailwind utilities.
- A physical left/right class has a one-line reason in the review (for example a map that is geographically left).
- Directional icons that mean next or previous point along the inline direction.
- Logos, pins, checks, and play icons are not mirrored.

## Mixed direction

- Email, URL, phone, and bare Latin tokens are wrapped so they do not pull neighboring Arabic into the wrong order. Prefer `<bdi dir="ltr">`.
- An identifier in a URL stays ASCII.
- One digit system per page. The proposed public default is Latin digits, documented in `DESIGN.md`.

## Forms and announcements

- Each input has a label associated with it (`for`/`id` or an enclosing label).
- The error text names the field and the correction. It is programmatically tied to the control.
- Placeholder text is not the only label.
- A loading state has text, not only a spinner.
- An empty state tells the person what to do next.
- Status is not conveyed by color alone. The accent color in `DESIGN.md` is for a status word, and the word is present.

## Keyboard and focus

- Every action can be reached by keyboard.
- Focus order follows the visual RTL order.
- The focus ring is visible on buttons, links, and inputs. Outline removal has a replacement.
- Escape closes a dialog, and focus returns to the control that opened it.
- A control's accessible name matches its visible Arabic label.

## Contrast, motion, and width

- Body text and button text use the pairs in `DESIGN.md` once those tokens ship. Until then, note the computed colors and whether they were measured.
- Non-text boundaries that are the only edge of a control meet 3:1 against the adjacent color. The proposed border is `#6F8778` on `#F4F7F5` (3.60:1 in the brief's calculation, not a lab retest of the app).
- `prefers-reduced-motion: reduce` disables decorative motion.
- At 360px and at 390px, nothing causes horizontal scrolling. At 1280px, the text column stays within the measure in `DESIGN.md`.
- Primary targets are at least 24px CSS on both axes (WCAG 2.2 2.5.8 AA). The brief asks for 44px on primary actions. Record which one the screen uses.

## Screen reader smoke

On one pass, with the tool named in the report:

- The language is announced as Arabic.
- The page title or `h1` is the screen name.
- The primary action is a link or button with the visible name.
- An error example is read without requiring the reviewer to guess the color.
