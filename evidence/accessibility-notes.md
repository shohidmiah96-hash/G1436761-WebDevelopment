# Accessibility audit — Discover Sylhet

Audit tool: Google Chrome Lighthouse (headless) plus a manual WCAG 2.2 AA
checklist. Reports for every page are saved in `evidence/lighthouse/`
(`index.html`, `attractions.html`, `favourites.html`, `about.html`,
`contact.html`).

## Lighthouse results

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| index.html | 92 | 100 | 100 | 100 |
| attractions.html | 93 | 100 | 100 | 100 |
| favourites.html | 100 | 100 | 100 | 100 |
| about.html | 100 | 100 | 100 | 100 |
| contact.html | 100 | 100 | 100 | 100 |

## Colour contrast (WCAG AA requires 4.5:1 for normal text)

| Pair used in CSS | Ratio |
|---|---|
| Body text `#505e54` on paper `#f8f6ee` | 6.32:1 |
| Headings `#182b21` on paper `#f8f6ee` | 13.8:1 |
| Forest green `#234633` on paper `#f8f6ee` | 9.73:1 |
| Category badge `#254430` on `#eff1e5` | 9.44:1 |
| Error text `#902b24` on card `#fffcf6` | 8.02:1 |
| Gold eyebrow `#e7c781` on hero green `#20382b` | 7.75:1 |
| Button text `#fffcf6` on forest `#234633` | 10.28:1 |
| Footer text `#d0dbce` on deep green `#142e23` | 10.18:1 |

## Manual checklist

- [x] One `<h1>` per page; headings follow `<h1>` → `<h2>` → `<h3>` order.
- [x] Every meaningful image has descriptive `alt` text; decorative logo
      (`media/mark.svg`) uses empty `alt=""`.
- [x] Every form control has a `<label>`; errors are linked with
      `aria-describedby` and marked with `aria-invalid`.
- [x] Landmark elements: `<header>`, `<nav aria-label="Main navigation">`,
      `<main id="main">`, `<footer>`, plus a "Skip to content" link.
- [x] All interactive controls are real `<a>` or `<button>` elements and can
      be operated with Tab/Enter; visible `:focus-visible` outline.
- [x] Favourite heart buttons expose state with `aria-pressed` and a clear
      accessible label ("Add/Remove … to/from My Places").
- [x] Filter buttons use `aria-pressed`; result count uses `role="status"`
      so changes are announced without moving focus.
- [x] Details dialog uses the native `<dialog>` element: Escape closes it,
      focus moves to the close button, and returns to the card button on close.
- [x] `prefers-reduced-motion` disables the small hover transitions.
- [x] Responsive breakpoints at 39rem (tablet) and 50rem (desktop); cards
      re-flow from one to two/three columns.
- [x] Images carry `width`/`height` to reduce layout shift; off-card images
      use `loading="lazy"`; the hero image uses `fetchpriority="high"`.

## Two improvements made (before / after)

### Fix 1 — Category filter: dropdown replaced by visible buttons
- **Problem1.png (before):** the original filter was a single
  "All categories" dropdown. Its selected state was not obvious, it offered
  no visible result feedback, and it is a small target on touch screens.
- **Fix1.png (after):** the rebuilt page shows category buttons (chips)
  `All / Nature / Landmark / Culture / Museum`. The active button uses
  `aria-pressed="true"` and a filled style, and an accessible
  `role="status"` line ("6 places found") announces the result count as the
  visitor filters. Buttons are at least 40px high for touch use.

### Fix 2 — Contact form: inline validation feedback
- **Problem2.png (before):** the form presented empty fields with no
  per-field explanation if submitted blank.
- **Fix2.png (after):** submitting an empty form marks each field with
  `aria-invalid="true"`, shows a specific message under the field
  (`Enter your name.`, `Enter a valid email address…`,
  `Enter at least 10 characters…`), moves focus to the first invalid field,
  and reports a summary in a `role="status"` paragraph. Valid entries show
  a clear confirmation message.
