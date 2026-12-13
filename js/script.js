"use strict";

/* Discover Sylhet — city guide script.
   The attractions array below holds the places shown on the
   cards. Saved places are kept in localStorage under
   "sylhet.myplaces". */

/* The six attractions shown in the guide */
const attractions = [
  {
    id: "malnicherra",
    name: "Malnicherra Tea Estate",
    category: "Nature",
    area: "Airport Road",
    image: "garden",
    alt: "Green rows of tea bushes beside a path on a wooded slope",
    summary: "Rows of tea bushes and wooded slopes give this working estate its quiet, green character.",
    details: "Just north of the city centre, Malnicherra offers a close look at the tea-growing landscape that Sylhet is known for.",
    tip: "This is a working estate. Ask about visitor access before entering and avoid walking between planted rows without permission.",
    featured: true
  },
  {
    id: "keane-bridge",
    name: "Keane Bridge",
    category: "Landmark",
    area: "Surma Riverfront",
    image: "bridge",
    alt: "The steel spans of Keane Bridge reflected in the Surma River",
    summary: "A steel arch bridge over the Surma River and one of the city’s most recognisable sights.",
    details: "Start from the north bank for a view of the steel spans across the Surma. The bridge sits right beside Ali Amjad’s Clock, making the two landmarks an easy pairing.",
    tip: "Use designated walking areas, and choose a spot on the riverbank rather than stopping in traffic for photographs.",
    featured: true
  },
  {
    id: "shah-jalal",
    name: "Hazrat Shah Jalal Shrine",
    category: "Culture",
    area: "Dargah Gate",
    image: "shrine",
    alt: "People outside the arched entrance to the Hazrat Shah Jalal Shrine",
    summary: "An important Sufi pilgrimage site in the heart of Sylhet.",
    details: "The shrine honours Shah Jalal, a Sufi saint associated with Sylhet. It remains an active place of worship as well as a historic site.",
    tip: "Dress modestly and follow local guidance about footwear, access and photography.",
    featured: true
  },
  {
    id: "ali-amjad",
    name: "Ali Amjad’s Clock",
    category: "Landmark",
    area: "Surma Riverfront",
    image: "clock",
    alt: "Ali Amjad’s red clock tower near Keane Bridge",
    summary: "A distinctive red clock tower at the northern end of Keane Bridge.",
    details: "The nineteenth-century clock tower is a familiar riverside meeting point. Walk a little farther along the bank to frame the clock and bridge in the same view.",
    tip: "Visit the tower and Keane Bridge on the same outing; they are next to each other."
  },
  {
    id: "shahi-eidgah",
    name: "Shahi Eidgah",
    category: "Culture",
    area: "Shahi Eidgah neighbourhood",
    image: "eidgah",
    alt: "Broad steps leading to the open-air prayer ground at Shahi Eidgah",
    summary: "Broad steps lead to this historic open-air prayer ground.",
    details: "An eidgah is an open space for congregational Eid prayers. Here, the broad stairway and raised enclosure give a sense of the scale of those gatherings.",
    tip: "Check whether a service or gathering is taking place and give worshippers space."
  },
  {
    id: "osmani-museum",
    name: "Osmani Museum",
    category: "Museum",
    area: "Nur Manzil, Dhopa Dighir Par",
    image: "museum",
    alt: "Entrance gate and sign at the Osmani Museum in Sylhet",
    summary: "A small house museum dedicated to General M. A. G. Osmani.",
    details: "Set in Osmani’s family home, the museum introduces a figure who commanded Bangladesh’s liberation forces in 1971. The building offers a more intimate stop than the city’s large outdoor landmarks.",
    tip: "Confirm opening hours locally before going, especially on public holidays."
  }
];

/* Small helpers */
const get = (selector) => document.querySelector(selector);
const getAll = (selector) => Array.from(document.querySelectorAll(selector));
const ICONS = "media/icons.svg";
const STORAGE_KEY = "sylhet.myplaces";

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="${ICONS}#${name}"></use></svg>`;
}

// Lowercase and remove apostrophes so "Shah Jalal" and "shah jalal" match.
function normalise(text) {
  return text.toLowerCase().replace(/[’']/g, "");
}

/* Favourites saved in localStorage */
// A Set keeps the saved ids unique and makes add/remove simple.
const saved = new Set();

function readFavourites() {
  saved.clear();
  try {
    const ids = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    ids.forEach((id) => {
      if (attractions.some((place) => place.id === id)) saved.add(id);
    });
  } catch {
    // Ignore corrupt or blocked storage and start with an empty list.
  }
}

function writeFavourites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved]));
}

// Refresh every count badge (header and saved-page heading).
function syncCounts() {
  getAll("[data-count]").forEach((el) => {
    el.textContent = saved.size;
  });
}

function togglePlace(place, button) {
  const wasSaved = saved.has(place.id);
  if (wasSaved) {
    saved.delete(place.id);
  } else {
    saved.add(place.id);
  }
  writeFavourites();
  syncCounts();

  const announcement = get("[data-announcement]");
  if (announcement) {
    announcement.textContent = `${place.name} ${wasSaved ? "removed from" : "added to"} My Places. ${saved.size} saved.`;
  }

  // On the saved page, rebuild the list and keep focus on the card.
  const grid = get('[data-cards="saved"]');
  if (grid) {
    const card = button ? button.closest(".card") : null;
    const position = card ? [...grid.children].indexOf(card) : -1;
    renderSaved();
    const nextCard = grid.children[Math.min(position, grid.children.length - 1)];
    (nextCard?.querySelector(".save-button") || get("#saved-title"))?.focus();
  } else if (button) {
    renderSaveButton(button, place);
  }
}

/* Building cards */
function renderSaveButton(button, place) {
  const isSaved = saved.has(place.id);
  button.setAttribute("aria-pressed", String(isSaved));
  button.setAttribute("aria-label", isSaved
    ? `Remove ${place.name} from My Places`
    : `Save ${place.name} to My Places`);
  button.title = isSaved ? "Remove from My Places" : "Add to My Places";
}

function makeCard(place) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-media">
      <img loading="lazy" width="720" height="416" alt="">
      <span class="badge"></span>
    </div>
    <button class="save-button" type="button" aria-pressed="false">${icon("heart")}</button>
    <div class="card-body">
      <h3></h3>
      <p class="card-location">${icon("pin")} <span></span></p>
      <p class="card-description"></p>
      <button class="text-link card-detail" type="button" aria-haspopup="dialog">
        View details ${icon("arrow")}
      </button>
    </div>`;

  const image = card.querySelector("img");
  image.src = `media/images/${place.image}.webp`;
  image.alt = place.alt;
  card.querySelector(".badge").textContent = place.category;
  card.querySelector("h3").textContent = place.name;
  card.querySelector(".card-location span").textContent = place.area;
  card.querySelector(".card-description").textContent = place.summary;

  const saveButton = card.querySelector(".save-button");
  renderSaveButton(saveButton, place);
  saveButton.addEventListener("click", () => togglePlace(place, saveButton));

  const detailButton = card.querySelector(".card-detail");
  detailButton.setAttribute("aria-label", `View details for ${place.name}`);
  detailButton.addEventListener("click", () => openDetails(place, detailButton));

  return card;
}

function fillGrid(selector, places) {
  const grid = get(selector);
  if (!grid) return;
  grid.replaceChildren(...places.map(makeCard));
}

// Featured places on the home page.
function renderFeatured() {
  fillGrid('[data-cards="featured"]', attractions.filter((p) => p.featured));
}

// All places with search and category filtering.
function renderAll() {
  const grid = get('[data-cards="all"]');
  if (!grid) return;

  const searchInput = get("#search");
  const activeChip = get(".chip[aria-pressed='true']");
  const category = activeChip ? activeChip.dataset.category : "";
  const words = normalise(searchInput.value).trim().split(/\s+/).filter(Boolean);

  const places = attractions.filter((place) => {
    const haystack = normalise([place.name, place.category, place.area, place.summary, place.details].join(" "));
    const matchesCategory = !category || place.category === category;
    const matchesWords = words.every((word) => haystack.includes(word));
    return matchesCategory && matchesWords;
  });

  fillGrid('[data-cards="all"]', places);

  const resultLine = get("[data-results]");
  if (resultLine) {
    resultLine.textContent = `${places.length} ${places.length === 1 ? "place" : "places"} found`;
  }
  const empty = get("[data-empty]");
  if (empty) empty.hidden = places.length > 0;
}

// Saved places on the favourites page.
function renderSaved() {
  const grid = get('[data-cards="saved"]');
  if (!grid) return;
  const places = attractions.filter((p) => saved.has(p.id));
  fillGrid('[data-cards="saved"]', places);

  const empty = get("[data-empty-saved]");
  if (empty) empty.hidden = places.length > 0;
}

/* View details dialog */
let detailsTrigger = null;

function openDetails(place, trigger) {
  const dialog = get("[data-details]");
  if (!dialog) return;
  detailsTrigger = trigger;

  dialog.innerHTML = `
    <img class="dialog-media" alt="">
    <button class="close-button" type="button" aria-label="Close details">${icon("close")}</button>
    <div class="dialog-body">
      <span class="badge"></span>
      <h2 id="detail-title"></h2>
      <p class="card-location">${icon("pin")} <span></span></p>
      <p class="detail-summary"></p>
      <h3>Visitor tip</h3>
      <p class="detail-tip"></p>
    </div>`;

  const image = dialog.querySelector("img");
  image.src = `media/images/${place.image}.webp`;
  image.alt = place.alt;
  dialog.querySelector(".badge").textContent = place.category;
  dialog.querySelector("#detail-title").textContent = place.name;
  dialog.querySelector(".card-location span").textContent = place.area;
  dialog.querySelector(".detail-summary").textContent = place.details;
  dialog.querySelector(".detail-tip").textContent = place.tip;

  dialog.querySelector(".close-button").addEventListener("click", () => dialog.close());
  dialog.showModal();
  dialog.querySelector(".close-button").focus();
}

function setupDialog() {
  const dialog = get("[data-details]");
  if (!dialog) return;

  // Clicking the dimmed backdrop closes the dialog.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  // Put focus back on the card button when the dialog closes.
  dialog.addEventListener("close", () => {
    if (detailsTrigger) detailsTrigger.focus();
  });
}

/* Search and category filters */
function setupFilters() {
  const grid = get('[data-cards="all"]');
  if (!grid) return;

  const searchInput = get("#search");
  searchInput.addEventListener("input", renderAll);

  getAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      getAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      renderAll();
    });
  });

  const reset = get("[data-reset]");
  if (reset) {
    reset.addEventListener("click", () => {
      searchInput.value = "";
      getAll(".chip").forEach((c, i) => c.setAttribute("aria-pressed", String(i === 0)));
      renderAll();
      searchInput.focus();
    });
  }
}

/* Contact form validation */
function setupEnquiryForm(form) {
  const fields = Array.from(form.querySelectorAll("input, textarea"));
  const status = form.querySelector("[data-form-status]");
  const messages = {
    name: "Enter your name.",
    email: "Enter a valid email address, such as name@example.com.",
    message: "Enter at least 10 characters in your message."
  };

  function validate(field) {
    const value = field.value.trim();
    let valid = field.validity.valid;
    if (field.name === "name" && value.length === 0) valid = false;
    if (field.name === "message" && value.length < 10) valid = false;

    if (valid) {
      field.removeAttribute("aria-invalid");
    } else {
      field.setAttribute("aria-invalid", "true");
    }
    const errorLine = document.getElementById(`${field.id}-error`);
    if (errorLine) errorLine.textContent = valid ? "" : messages[field.name];
    return valid;
  }

  // Use our own error messages instead of the browser default bubbles.
  form.noValidate = true;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length > 0) {
      status.textContent = "Check the highlighted fields and try again.";
      invalid[0].focus();
      return;
    }
    form.reset();
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
    status.textContent = "Thank you — your enquiry passed validation. This student demo does not send or store messages.";
  });

  // Re-check a field while the user types.
  form.addEventListener("input", (event) => {
    if (event.target.matches('[aria-invalid="true"]')) validate(event.target);
  });
}

/* Mobile menu */
function setupMenu() {
  const toggle = get(".menu-toggle");
  const nav = get("#site-nav");
  if (!toggle || !nav) return;

  const narrow = matchMedia("(max-width: 49.99rem)");

  function setMenu(open) {
    toggle.hidden = !narrow.matches;
    nav.hidden = narrow.matches && !open;
    toggle.setAttribute("aria-expanded", String(narrow.matches && open));
  }

  toggle.addEventListener("click", () => setMenu(nav.hidden));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && narrow.matches && !nav.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  narrow.addEventListener("change", () => setMenu(false));
  setMenu(false);
}

/* Start everything on load */
readFavourites();
syncCounts();
renderFeatured();
renderAll();
renderSaved();
setupDialog();
setupFilters();
setupMenu();

const enquiry = get("[data-enquiry]");
if (enquiry) setupEnquiryForm(enquiry);

// Skip link moves focus to the main content.
get(".skip-link")?.addEventListener("click", (event) => {
  event.preventDefault();
  const main = get("#main");
  main.focus({ preventScroll: true });
  main.scrollIntoView();
});
