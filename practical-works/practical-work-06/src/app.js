const refinements = document.querySelector("#refinements");

const preferences = document.querySelector("#preferences");
const picksGrid = document.querySelector("#picks-grid");
const catalogGrid = document.querySelector("#catalog-grid");
const favoritesGrid = document.querySelector("#favorites-grid");
const filters = document.querySelector("#filters");
const catalogCount = document.querySelector("#catalog-count");
const catalogPagination = document.querySelector("#catalog-pagination");
const catalogPrev = document.querySelector("#catalog-prev");
const catalogNext = document.querySelector("#catalog-next");
const catalogPageLabel = document.querySelector("#catalog-page");
const catalogPageSize = 24;
const dialog = document.querySelector("#film-dialog");
const detailSave = document.querySelector("#detail-save");
const cardTemplate = document.querySelector("#film-template");
const storageKey = "kino-po-nastroeniyu-beta-favorites";
const copy = messages.ru;
const collator = new Intl.Collator("ru");
const filmById = new Map(catalog.map(film => [film.id, film]));
const saved = readFavorites();
let activeFilm;
let detailTrigger;
let catalogPage = 1;
let submittedRequest;
let previousView = "home";

function readFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey));
    return new Set(Array.isArray(ids) ? ids.filter(id => filmById.has(id)) : []);
  } catch {
    return new Set();
  }
}

function updateBookmark(button, film) {
  const isSaved = saved.has(film.id);
  button.setAttribute("aria-pressed", String(isSaved));
  button.setAttribute("aria-label", `${copy.bookmark} — ${film.title}`);
  button.title = favoriteAction(isSaved);
}

function favoriteAction(isSaved) {
  return isSaved ? copy.removeFavorite : copy.addFavorite;
}

function toggleFavorite(film) {
  if (saved.has(film.id)) {
    saved.delete(film.id);
  } else {
    saved.add(film.id);
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } catch {
    // The current tab keeps its favorites when browser storage is unavailable.
  }
  const focusWasOnSavedCard = favoritesGrid.contains(document.activeElement);
  renderFavorites();
  for (const card of document.querySelectorAll(`[data-film="${film.id}"]`)) {
    updateBookmark(card.querySelector(".bookmark"), film);
  }
  if (activeFilm) updateDetailSave();
  if (focusWasOnSavedCard) {
    (favoritesGrid.querySelector(".bookmark") || document.querySelector("#favorites-title")).focus();
  }
}

function updateDetailSave() {
  const isSaved = saved.has(activeFilm.id);
  detailSave.textContent = favoriteAction(isSaved);
}

function openDetails(film, trigger) {
  activeFilm = film;
  detailTrigger = trigger;
  const { title, description } = film;
  const genres = film.genres.map(genre => copy.labels.genre[genre]).join(", ");
  document.querySelector("#detail-title").textContent = title;
  document.querySelector("#detail-meta").textContent = `${genres} · ${formatDuration(film.duration)}`;
  document.querySelector("#detail-description").textContent = description;
  document.querySelector("#detail-effects").textContent = copy.detailsEffect(
    film.effects.map(effect => copy.labels.effect[effect].toLowerCase()));
  document.querySelector("#detail-company").textContent = copy.detailsCompany(
    film.companies.map(company => copy.companyInSentence[company]));
  updateDetailSave();
  dialog.showModal();
}

function makeCard({ film, matches }) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.dataset.film = film.id;
  const art = card.querySelector(".film-art");
  art.dataset.genre = film.genres[0];
  art.dataset.pace = film.pace;
  card.querySelector(".film-meta").textContent = formatDuration(film.duration);
  for (const genre of film.genres) {
    const tag = document.createElement("span");
    tag.dataset.genre = genre;
    tag.textContent = copy.labels.genre[genre];
    card.querySelector(".film-genres").append(tag);
  }
  card.querySelector(".film-reason").textContent = film.description;
  const title = card.querySelector(".film-title");
  title.textContent = film.title;
  title.addEventListener("click", () => openDetails(film, title));
  const bookmark = card.querySelector(".bookmark");
  updateBookmark(bookmark, film);
  bookmark.addEventListener("click", () => toggleFavorite(film));
  if (matches) {
    const heading = card.querySelector(".match-heading");
    heading.textContent = copy.why;
    heading.hidden = false;
    const label = card.querySelector(".film-match");
    label.hidden = false;
    label.textContent = matches;
  }
  return card;
}

function renderFilms(grid, films) {
  grid.replaceChildren(...films.map(film => makeCard({ film })));
}

function renderFavorites() {
  const count = document.querySelector("#favorite-count");
  count.textContent = saved.size;
  count.hidden = saved.size === 0;
  document.querySelector("#favorites-empty").hidden = saved.size > 0;
  renderFilms(favoritesGrid, [...saved].map(id => filmById.get(id)));
}

function choiceGroup({ name, choices = Object.keys(copy.labels[name]), type = "radio", required = false, initial, help, helpAfterChoices = false }) {
  const fieldset = document.createElement("fieldset");
  fieldset.id = `question-${name}`;
  const legend = document.createElement("legend");
  legend.textContent = `${copy.questions[name]}${required ? " *" : ""}`;
  const list = document.createElement("div");
  list.className = "choices";
  for (const value of choices) {
    const option = document.createElement("label");
    option.className = "choice";
    const input = document.createElement("input");
    input.type = type;
    input.name = name;
    input.value = value;
    input.required = required;
    if (required) input.setAttribute("aria-describedby", `error-${name}`);
    input.checked = value === initial;
    const label = document.createElement("span");
    label.textContent = copy.labels[name][value];
    option.append(input, label);
    list.append(option);
  }
  fieldset.append(legend, list);
  if (help) {
    const hint = document.createElement("p");
    hint.id = `help-${name}`;
    hint.className = "question-help";
    hint.textContent = copy[help];
    fieldset.setAttribute("aria-describedby", hint.id);
    fieldset.insertBefore(hint, helpAfterChoices ? null : list);
  }
  if (required) {
    const error = document.createElement("p");
    error.id = `error-${name}`;
    error.className = "field-error";
    error.setAttribute("role", "alert");
    error.textContent = copy.required;
    error.hidden = true;
    fieldset.append(error);
  }
  return fieldset;
}

function fillSelect(id, group) {
  const select = document.querySelector(id);
  for (const [value, label] of Object.entries(copy.labels[group])) {
    select.append(new Option(label, value));
  }
}

function normalizeSearch(value) {
  return value.toLowerCase().replaceAll("ё", "е").normalize("NFD")
    .replace(/(\p{Script=Latin})\p{Mark}+/gu, "$1").normalize("NFC")
    .replace(/[·.'’\-]/gu, "").trim();
}

function renderCatalog() {
  const data = new FormData(filters);
  const query = normalizeSearch(data.get("query"));
  const genre = data.get("genre");
  const pace = data.get("pace");
  const results = catalog.filter(film =>
    (!query || normalizeSearch(film.title).includes(query) || normalizeSearch(catalogEnglish[film.id].title).includes(query)) &&
    (!genre || film.genres.includes(genre)) &&
    (!pace || film.pace === pace)
  );
  if (data.get("sort") === "title") {
    results.sort((a, b) => collator.compare(a.title, b.title));
  }
  const pages = Math.max(1, Math.ceil(results.length / catalogPageSize));
  catalogPage = Math.min(Math.max(catalogPage, 1), pages);
  const start = (catalogPage - 1) * catalogPageSize;
  const end = Math.min(start + catalogPageSize, results.length);
  catalogCount.textContent = pages > 1
    ? `${copy.count(results.length)} · ${copy.range(start + 1, end)}`
    : copy.count(results.length);
  document.querySelector("#catalog-empty").hidden = results.length !== 0;
  catalogPagination.hidden = pages === 1;
  catalogPageLabel.textContent = copy.page(catalogPage, pages);
  catalogPrev.disabled = catalogPage === 1;
  catalogNext.disabled = catalogPage === pages;
  renderFilms(catalogGrid, results.slice(start, end));
}

function resetCatalogPage() {
  catalogPage = 1;
  renderCatalog();
}

function changeCatalogPage(offset) {
  catalogPage += offset;
  renderCatalog();
  moveToHeading(catalogCount);
}

function readRequest() {
  const data = new FormData(preferences);
  return { mood: data.get("mood"), effect: data.get("effect"), selectedGenres: data.getAll("genre"),
    maxDuration: Number(data.get("duration")), company: data.get("company") };
}

function updateRefinements() {
  const { maxDuration, company } = readRequest();
  const labels = [];
  if (maxDuration) labels.push(copy.labels.duration[maxDuration]);
  if (company) labels.push(copy.labels.company[company]);
  document.querySelector("#refinement-count").textContent = labels.length ? ` · ${labels.length}` : "";
  document.querySelector("#refinement-summary").textContent = labels.length
    ? labels.join(" · ") : copy.refinements;
}

function validateQuestion(name) {
  const fieldset = document.querySelector(`#question-${name}`);
  const valid = Boolean(new FormData(preferences).get(name));
  fieldset.classList.toggle("has-error", !valid);
  document.querySelector(`#error-${name}`).hidden = valid;
  for (const input of fieldset.querySelectorAll("input")) {
    if (valid) input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid", "true");
  }
  return valid;
}

function explainMatch(result, request) {
  const { film, effectMatch, moodMatch, genreMatches } = result;
  const parts = [];
  if (effectMatch) parts.push(copy.matchEffect(copy.labels.effect[request.effect].toLowerCase()));
  if (moodMatch) parts.push(copy.matchMood(copy.labels.mood[request.mood].toLowerCase()));
  if (genreMatches.length) parts.push(copy.matchGenres(
    genreMatches.map(genre => copy.labels.genre[genre].toLowerCase()).join(", ")));
  if (request.maxDuration) parts.push(copy.matchDuration(formatDuration(film.duration), request.maxDuration));
  if (request.company) parts.push(copy.matchCompany(copy.companyInSentence[request.company]));
  return parts.length ? `${parts.join(" · ")}.` : copy.fallback;
}

function renderPicks(request) {
  const results = selectRecommendations(catalog, request);
  const { mood, effect, genre, duration, company } = copy.labels;
  const summary = [mood[request.mood], effect[request.effect], ...request.selectedGenres.map(value => genre[value])];
  if (request.maxDuration) summary.push(duration[request.maxDuration]);
  if (request.company) summary.push(company[request.company]);
  document.querySelector("#picks-summary").replaceChildren(...summary.map(text => {
    const tag = document.createElement("span");
    tag.className = "answer-tag";
    tag.textContent = text;
    return tag;
  }));
  const note = document.querySelector("#picks-note");
  note.hidden = !results.length || results.every(result => result.effectMatch && result.moodMatch);
  note.textContent = copy.partialMatch;
  document.querySelector("#picks-empty").hidden = results.length > 0;
  document.querySelector("#picks-actions").hidden = results.length === 0;
  picksGrid.replaceChildren(...results.map(result => makeCard({ film: result.film, matches: explainMatch(result, request) })));
}

function showPicks(event) {
  event.preventDefault();
  const invalid = ["mood", "effect"].filter(name => !validateQuestion(name));
  if (invalid.length) {
    document.querySelector(`#question-${invalid[0]} input`).focus();
    return;
  }
  submittedRequest = readRequest();
  renderPicks(submittedRequest);
  location.hash = "picks";
}

function moveToHeading(heading) {
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}

function route(focus) {
  const views = [...document.querySelectorAll(".view")];
  let selected = views.find(view => `#${view.id}` === location.hash) || views[0];
  if (selected.id === "picks" && !submittedRequest) {
    selected = document.querySelector("#quiz");
    history.replaceState(history.state, "", "#quiz");
  }
  if (selected.id === "quiz" && previousView === "picks") {
    const request = readRequest();
    refinements.open = Boolean(request.maxDuration || request.company);
  }
  previousView = selected.id;
  for (const view of views) view.hidden = view !== selected;
  for (const link of document.querySelectorAll("[data-route]")) {
    if (link.dataset.route === (selected.dataset.tab || selected.id)) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
  if (focus) {
    window.scrollTo(0, 0);
    selected.querySelector("h1").focus({ preventScroll: true });
  }
}

document.querySelector("#quiz-questions").append(
  choiceGroup({ name: "mood", required: true }),
  choiceGroup({ name: "effect", choices: ["relax", "laugh", "energize", "reflect"], required: true }),
  choiceGroup({ name: "genre", type: "checkbox", help: "genreHelp" })
);
document.querySelector("#extra-questions").append(
  choiceGroup({ name: "duration", initial: "", help: "durationHelp", helpAfterChoices: true }),
  choiceGroup({ name: "company", initial: "" })
);
fillSelect("#genre-filter", "genre");
fillSelect("#pace-filter", "pace");
updateRefinements();
renderCatalog();
renderFavorites();
// A new load starts at the landing page. Hashes track navigation in this session.
if (location.hash) {
  const url = new URL(location.href);
  url.hash = "";
  history.replaceState(history.state, "", url);
}
route(false);

window.addEventListener("hashchange", () => route(true));
preferences.addEventListener("submit", showPicks);
preferences.addEventListener("change", event => {
  if (["mood", "effect"].includes(event.target.name)) validateQuestion(event.target.name);
  updateRefinements();
});
filters.addEventListener("input", resetCatalogPage);
filters.addEventListener("submit", event => event.preventDefault());
filters.addEventListener("reset", () => setTimeout(resetCatalogPage));
catalogPrev.addEventListener("click", () => changeCatalogPage(-1));
catalogNext.addEventListener("click", () => changeCatalogPage(1));
detailSave.addEventListener("click", () => toggleFavorite(activeFilm));
dialog.addEventListener("close", () => {
  if (detailTrigger?.isConnected) {
    detailTrigger.focus();
  } else {
    document.querySelector("#favorites-title").focus();
  }
  activeFilm = undefined;
  detailTrigger = undefined;
});
