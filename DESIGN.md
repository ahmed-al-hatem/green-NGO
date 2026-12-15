# Design brief

Status of every token, layout, and illustration in this file: **Proposed**. Nothing here is an approved brand system, and nothing here authorizes a redesign. The running screen is the heading in `src/App.tsx`. `src/index.css` already stores color variables; those values are an implementation draft, not this brief.

`GREEN-NGO-REBUILD-PLAN-EN.md` was not available. This brief covers the public Home → Programs → Program Details journey only.

## Audiences and first tasks

The reference portal [akhdar-web-portal](https://github.com/ahmed-al-hatem/akhdar-web-portal) declares these audiences in `src/App.tsx` and related pages. That app was read, not run. Do not assume those routes work end to end, and do not copy its layout.

| Audience | What they need first | Where the reference names them |
| --- | --- | --- |
| Public visitor | Find what the organization does and open one program | `/`, `/programs` |
| Person seeking a program | Read who a program is for, where it is, and its dates | Program details. The reference opens this in a modal on `/programs`, with no `/programs/:id` route in `src/App.tsx` |
| Beneficiary, donor, trainer, employee | Account and dashboard tasks | `/register/beneficiary`, `/register/donor`, `/register/trainer`, `/register/employee`, and role dashboards |

The first journey is the public one. Registration, donations, and dashboards stay out of this brief until a later task names them.

Priority tasks for a visitor:

1. Understand that this is a humanitarian relief and development organization, without a statistic.
2. Open the program list.
3. Choose one program and read its name, type, place, dates, and description.
4. Return to the list.

The public name is unresolved. This repo's dictionary (`src/lib/dictionary.ts`) uses "منظمة البيئة الخضراء (Green NGO)". The reference programs page uses "منظمة أخضر". Use "المنظمة" in sample sentences until a name is approved. Do not invent a legal name.

Program-type words found in the reference `src/pages/Programs.tsx`, as vocabulary to reuse if the data contract keeps them:

| Key | Arabic label in that file |
| --- | --- |
| `agricultural_development` | التنمية الزراعية |
| `economic_empowerment` | التمكين الاقتصادي |
| `community_leadership` | القيادة المجتمعية |
| `psychosocial_support` | الدعم النفسي والاجتماعي |
| `vocational_training` | التدريب المهني |
| `entrepreneurship` | ريادة الأعمال |

## Visual direction

**Cedar field record.** The page should read like a clear notice in a field office: institutional, quiet, and specific. Arabic text is the structure of the page, not a translation stacked under an English marketing layout.

This direction fits a Syrian humanitarian organization because visitors are often on a phone, in bright light, looking for a program rather than a campaign. A field record puts the program name, place, and dates where the eye starts, and it refuses pity imagery and impact theater.

One memorable element: the program name, set large in Noto Sans Arabic, with the place directly under it. Everything else stays quieter. Do not spend the page on a gradient hero, a row of identical stat cards, or a single italicized word in a headline.

The upstream `frontend-design` skill warns against a warm-cream page with a terracotta accent, an acid-green accent on black, a newspaper pastiche, and a generic card grid. This brief does not use those. Where this file and that skill disagree, this file wins.

## Color roles

Proposed hex values. Contrast ratios below are sRGB relative-luminance calculations for these pairs, done while writing this brief. They are not a test of the running app, and they are not a WCAG conformance claim.

| Role | Hex | Use |
| --- | --- | --- |
| Background | `#F4F7F5` | Page |
| Card | `#FFFFFF` | Program card and detail panel |
| Foreground | `#1A2820` | Body text. 14.23:1 on background, 15.35:1 on card |
| Muted foreground | `#3E4A43` | Secondary text. 8.59:1 on background, 9.27:1 on card |
| Primary | `#0F6E4C` | Primary button fill, text links, focus ring. 5.80:1 on background |
| Primary foreground | `#F7FBF8` | Text on primary. 5.99:1 on primary |
| Secondary | `#24315C` | Secondary button fill |
| Secondary foreground | `#F7F8FC` | Text on secondary. 11.86:1 on secondary |
| Accent | `#8A5A12` | Status text only, such as "مخطط". 5.48:1 on background. Not a decoration |
| Destructive | `#9F2D2D` | Error text. 6.74:1 on background. White on this fill is 7.27:1 |
| Border | `#6F8778` | Input and card borders that are the visible boundary. 3.60:1 on background |
| Ring | `#0F6E4C` | Focus ring, at least 2px, same contrast as primary on background |

`src/index.css` currently stores OKLCH component triples such as `--primary: 0.583 0.116 160.01` without an `oklch()` wrapper, for background, foreground, primary, secondary, accent, destructive, border, and related roles, including a `.dark` block. This brief does not convert those triples to hex and does not adopt the dark theme. Dark mode stays unresolved.

Do not publish beneficiary counts, budgets, or "lives changed" figures as design content. A missing number is an empty state, not a zero dressed up as impact.

## Type

Two families are already dependencies. Both are SIL Open Font License 1.1, as recorded in `package-lock.json` (`license: OFL-1.1`) and in the package `LICENSE` files fetched for these versions:

| Package | Version in the lockfile | Copyright line in that package license | Role |
| --- | --- | --- | --- |
| `@fontsource-variable/noto-sans-arabic` | 5.2.10 | Copyright 2022 The Noto Project Authors | Arabic UI and any line that is mostly Arabic |
| `@fontsource-variable/geist` | 5.2.8 | Copyright 2024 The Geist Project Authors | Latin-only UI, such as an isolated email or a short English term |

Noto Sans Arabic is the voice of the page. Geist is the Latin companion, used inside `bdi` or on a string that is entirely Latin. Do not set a third display family.

Proposed scale, on a 16px root:

| Style | Size / line-height | Weight | Use |
| --- | --- | --- | --- |
| Body | 1rem / 1.7 | 450 | Paragraphs. Arabic needs the extra line-height |
| Small | 0.875rem / 1.6 | 450 | Meta such as place and dates |
| Title | 1.25rem / 1.45 | 650 | Card title |
| Page title | 1.75rem / 1.35 | 650 | Programs and details |
| Home title | 2.25rem / 1.3 | 650 | One line on Home. 1.75rem below 390px |

Measure: about 65–75 Arabic characters on desktop. Align text to the start. Avoid all-caps Latin labels and avoid tracking-out eyebrows.

## Space, layout, icons, images

Proposed spacing from a 4px step: 4, 8, 12, 16, 24, 32, 48, 64. Page padding is 16px at 360px and 390px, 32px from 768px, content max-width 72rem. Stack sections with 48px, 64px from 1024px.

Proposed radius: 8px on buttons and inputs, 12px on cards. The current `--radius: 0.625rem` in `src/index.css` is the implementation draft.

Icons: `lucide-react` is the current dependency. A directional icon points along the inline direction (in RTL, "next" points left). Do not mirror logos, map pins, check marks, or playback marks. An icon button needs an accessible name. Proposed hit area for a primary action is 44px; WCAG 2.2 target size AA is 24px CSS pixels, which is the floor.

Images: no photographs of beneficiaries, staff, or identifiable places tied to a real case. No illustration is approved yet. Until one is, use type and the border, not a stock photo. A decorative image is `alt=""` and `aria-hidden="true"`. An informative image needs an Arabic `alt` that says what the visitor must know.

Motion: a control may animate when the person activates it. Page-load sequences and card hover lifts are out. Honor `prefers-reduced-motion: reduce` by turning those transitions off.

## The journey

Proposed page order. Routes are not implemented. There is no router in `package.json`.

### Home

Start-aligned. One title, one sentence, one primary action.

```
المنظمة
نعمل في الإغاثة والتنمية. اختر برنامجاً لقراءة مكانه ومدته.

[ تعرّف على البرامج ]
```

The primary action goes to Programs. There is no second action on Home until About or contact has an approved destination. No stat row.

### Programs

Title "البرامج". A short line: "البرامج الظاهرة هنا أمثلة. ليست قائمة معتمدة."

Then a filter for intervention area, using the type labels above when the fixture includes them. Then a list of cards. Each card is one link to Program Details and shows:

- type
- name
- two-line description
- place
- status, in the accent color only when a status word is needed

Empty filter: "لا توجد برامج في هذا المجال." with a control "عرض كل المجالات".

### Program Details

One column. Order, from the start:

1. Link "العودة إلى البرامج"
2. Type
3. Program name as the `h1`
4. Place, status, start date, end date
5. Description
6. Who it is for, only when the fixture has an age range. Omit gender unless an approved content task includes it
7. Text "للاستفسار عن هذا البرنامج، استخدم قناة التواصل بعد اعتمادها." The destination is unresolved. Do not invent an email address or a donation button

Do not show budget, beneficiary counts, or a success story on this page.

### Projects (P3A)

A listing at `/projects`, separate from the journey above. Title "المشاريع". Two lines under it: a program is a continuing area of work, and a project is a bounded initiative; then "المشاريع الظاهرة هنا أمثلة. ليست مبادرات معتمدة، ولا تتضمن أثراً أو تمويلاً."

Each record is an article, not a link. It shows the word "مثال", the initiative name, a short summary, the place, and the dates. There is no detail route and no placeholder control. Empty and error states use the same voice as the programs list: "لا توجد مشاريع للعرض." with a link to `/programs`, and "تعذّر تحميل المشاريع." with "إعادة المحاولة". Reuse this brief's type, color, spacing, and logical alignment. Do not add a stat row.

### Success stories (P3B)

A listing at `/success-stories`, separate from programs and projects. Title "قصص النجاح". Under it, a short lead stating that these are brief previews with no detail pages in this slice, then "القصص الظاهرة هنا أمثلة توضيحية فقط. لا تمثل أشخاصاً حقيقيين، ولا تتضمن صوراً أو شهادات أو ادعاءات أثر."

Each preview is an article, not a link, with no detail route and no disabled placeholder controls. It shows "مثال توضيحي", a synthetic title, a short summary, the field, the place, and a date (or an unset-date note). No photographs, no real people, no testimonials, and no impact figures. Empty and error states match the same Arabic voice: "لا توجد قصص نجاح للعرض." with a link to `/programs`, and "تعذّر تحميل قصص النجاح." with "إعادة المحاولة".

### Transparency (P3C)

A page at `/transparency`, separate from programs, projects, and success stories. Title "الشفافية". A short lead: the page shows approved public documents when they are published. Then the empty notice "لا توجد وثائق منشورة للعرض حاليًا." No sample reports, no published-document claims, no complaint or tender controls, and no invented contact destinations. Reuse this brief's type, color, spacing, and logical alignment. Do not add a fetching layer or a stat row.

## Component states

Every list and detail view has these states. Words are Arabic, in the same voice as the rest of the page.

| State | What the person sees | Notes |
| --- | --- | --- |
| Loading | "جارٍ التحميل" plus a reserved space the size of the list or title | The text is available to assistive tech. A skeleton may accompany it |
| Empty | What is missing, and the next action | "لا توجد برامج للعرض." / "عرض كل المجالات" |
| Error | What failed, and a retry control named "إعادة المحاولة" | "تعذّر تحميل البرامج." Do not apologize, and do not say "something went wrong" |
| Success | The same verb as the action, in the past | Use only after a real action exists. The program journey has no submit |
| Focus | A 2px ring in the ring color, offset from the control | Visible on a card link, a filter, and the retry button. Do not remove outlines without replacing them |

Buttons use a visible disabled state (`aria-disabled` or `disabled`, with text that still explains why when the reason is not obvious).

## Arabic tone

Write as a colleague handing someone a clear note. Short sentences. Concrete nouns: program, place, date. No slogans, no pity, no claim that a program changed a life, and no number that is not in the fixture.

| Use | Avoid |
| --- | --- |
| تعرّف على البرامج | كن جزءاً من التغيير |
| برنامج التدريب المهني في حلب | قصة نجاح ملهمة |
| تعذّر تحميل البرامج. | عذراً، حدث خطأ غير متوقع! |
| لا توجد برامج في هذا المجال. | لم نعثر على أي نتائج مذهلة |

Sample mixed-direction line. The email and the Latin term stay left-to-right:

```html
<p lang="ar" dir="rtl">
  للمراسلة لاحقاً: <bdi dir="ltr">name@example.org</bdi>.
  المصطلح الإنجليزي <bdi dir="ltr">WASH</bdi> يبقى كما هو داخل الجملة.
</p>
```

Digits in identifiers, phones, and URLs use `bdi dir="ltr"`. Everyday dates may use Arabic-Indic or Latin digits. Pick one per page and keep it. Proposed default for the public site: Latin digits, because program ids and dates are compared with forms.

## Responsive behavior

| Width | Behavior |
| --- | --- |
| 360px and 390px | One column. Page padding 16px. Home title 1.75rem. Filter stacks above the list. Primary button is full width. No horizontal scroll from a card |
| 768px | List may be two columns. Home title 2.25rem. Button width follows its label |
| 1024px and up | Content max-width 72rem, still start-aligned. List may be three columns. Details stay one reading column, about 65–75 characters |

Check 360px, 390px, and a desktop width of 1280px. Keyboard order follows the visual Arabic order: the first control in the header is at the inline start, which is the right edge when `dir="rtl"`.

## Visual acceptance checks

A reviewer can use this list on a future build. None of these checks were run against a redesigned UI, because that UI does not exist.

- Home shows one title, one sentence, and "تعرّف على البرامج". It shows no impact number.
- Programs and Program Details use the heading order above, in Arabic, start-aligned.
- A card link, the filter, and "إعادة المحاولة" show the focus ring when reached by keyboard.
- Body text on the page background meets the foreground pair above. Text on a primary button uses the primary-foreground pair.
- An email or URL inside an Arabic sentence does not reorder the Arabic words around it.
- At 360px and 390px the page has no horizontal scroll.
- The page does not show a photograph of a person, a donor name, or a fabricated result.
- `prefers-reduced-motion: reduce` leaves the page readable with no entrance animation.
- Loading, empty, and error use the sentences in the state table.
