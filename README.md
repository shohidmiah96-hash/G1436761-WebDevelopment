# Discover Sylhet — City Guide

A city guide website for Sylhet, Bangladesh, built with plain HTML, CSS
and vanilla JavaScript (DOM only).

Module: CPU4104-20C Web Development — Summative Assessment.

## How to run

There is no install step or build process.

- Open `index.html` directly in a browser, or
- run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/index.html`.

## Files

- `index.html` — home: hero banner, three featured places, about preview
- `attractions.html` — all six places with search and category buttons
- `favourites.html` — saved shortlist, total count and remove buttons
- `about.html` — city introduction, tips and photo credits
- `contact.html` — enquiry form with browser-side validation
- `css/style.css` — mobile-first styles; colours are variables at the top
- `js/script.js` — place data, cards, filters, saved places and form logic
- `media/` — WebP photos, fonts, SVG icons and the logo mark
- `evidence/` — before/after screenshots, the before-after evidence page, accessibility notes, and before/after Lighthouse reports

## What the website does

- Home page shows the title, navigation, hero banner, three featured cards and the footer.
- Attractions page lists six cards (image, name, category, area, short summary,
  View details and a save button). The search box filters as you type and the
  category buttons narrow the list; a result count updates with each change.
- View details opens a dialog with a longer description and a visitor tip.
- My Places adds and removes saved places with the heart button. The total
  updates in the header and on the saved page, and the list stays in the browser
  (`localStorage`) after refresh.
- About page introduces the city, lists three practical tips and credits the photos.
- Contact page validates name, email and message in the browser; it shows a
  specific message under each invalid field and does not send or store anything.

## Changing the site

- Add or edit a place in the `attractions` array in `js/script.js`. Each object
  sets the name, category, area, image file, alt text, summary, details and tip.
- Page headings and paragraphs are edited in the HTML files.
- Colours and font stacks are the CSS variables at the top of `css/style.css`.
- Put a new photo in `media/images/` and point the place's `image` field at it.

## Notes

- CSS is mobile-first: base styles are for phones, with breakpoints at 39rem
  (tablet) and 50rem (desktop).
- Accessibility details: skip link, labelled form controls, `aria-pressed` and
  `aria-invalid` states, descriptive alt text, visible focus outlines and
  reduced-motion support.
- Photos were resized to WebP; authors and Creative Commons licences are listed
  on the About page.

## Browser support

Works in current Chrome, Edge, Firefox and Safari. The details view uses the
native `<dialog>` element.
