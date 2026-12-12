const genres = {
  comedy: "Комедия",
  drama: "Драма",
  scifi: "Фантастика",
  adventure: "Приключения",
  animation: "Анимация",
  mystery: "Детектив"
};
const moods = {
  tired: "Усталое",
  calm: "Спокойное",
  energetic: "Бодрое",
  anxious: "Тревожное"
};
const effects = {
  relax: "Расслабиться",
  laugh: "Посмеяться",
  energize: "Взбодриться",
  reflect: "Задуматься",
  inspire: "Вдохновиться"
};
const paces = {
  calm: "Неспешный",
  moderate: "Умеренный",
  fast: "Динамичный"
};
const durations = { "90": "До 90 минут", "120": "До 2 часов", "": "Неважно" };
const companies = { solo: "Один", friends: "С друзьями", family: "С семьёй", "": "Неважно" };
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
const collator = new Intl.Collator("ru");
const storageKey = "kino-po-nastroeniyu-beta-favorites";
const filmById = new Map(catalog.map(film => [film.id, film]));
const saved = readFavorites();
let activeFilm;
let detailTrigger;
let catalogPage = 1;
let hasRecommendations = false;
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
  button.setAttribute("aria-label", `Избранное — ${film.title}`);
  button.title = isSaved ? "Удалить из избранного" : "Добавить в избранное";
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
  detailSave.textContent = isSaved ? "Удалить из избранного" : "Добавить в избранное";
}

function openDetails(film, trigger) {
  activeFilm = film;
  detailTrigger = trigger;
  document.querySelector("#detail-title").textContent = film.title;
  document.querySelector("#detail-meta").textContent = metadata(film);
  document.querySelector("#detail-description").textContent = film.description;
  document.querySelector("#detail-effects").textContent =
    `Подойдёт, если хочется ${film.effects.map(effect => effects[effect].toLowerCase()).join(" или ")}.`;
  document.querySelector("#detail-company").textContent =
    `Для просмотра: ${film.companies.map(company => ({solo: "одному", friends: "с друзьями", family: "с семьёй"})[company]).join(", ")}.`;
  updateDetailSave();
  dialog.showModal();
}

function metadata(film) {
  return `${film.genres.map(genre => genres[genre]).join(", ")} · ${formatDuration(film.duration)}`;
}

function makeCard({ film, matches }) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.dataset.film = film.id;
  const art = card.querySelector(".film-art");
  art.dataset.genre = film.genres[0];
  art.dataset.pace = film.pace;
  card.querySelector(".film-meta").textContent = metadata(film);
  card.querySelector(".film-reason").textContent = film.description;
  const title = card.querySelector(".film-title");
  title.textContent = film.title;
  title.addEventListener("click", () => openDetails(film, title));
  const bookmark = card.querySelector(".bookmark");
  updateBookmark(bookmark, film);
  bookmark.addEventListener("click", () => toggleFavorite(film));
  if (matches) {
    card.querySelector(".match-heading").hidden = false;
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

function choiceGroup({ label, name, choices, type = "radio", required = false, initial, help }) {
  const fieldset = document.createElement("fieldset");
  fieldset.id = `question-${name}`;
  const legend = document.createElement("legend");
  legend.textContent = `${label}${required ? " *" : ""}`;
  const list = document.createElement("div");
  list.className = "choices";
  for (const [value, text] of Object.entries(choices)) {
    const option = document.createElement("label");
    option.className = "choice";
    const input = document.createElement("input");
    input.type = type;
    input.name = name;
    input.value = value;
    input.required = required;
    if (required) input.setAttribute("aria-describedby", `error-${name}`);
    input.checked = value === initial;
    option.append(input, text);
    list.append(option);
  }
  fieldset.append(legend);
  if (help) {
    const hint = document.createElement("p");
    hint.className = "question-help";
    hint.textContent = help;
    fieldset.append(hint);
  }
  fieldset.append(list);
  if (required) {
    const error = document.createElement("p");
    error.id = `error-${name}`;
    error.className = "field-error";
    error.setAttribute("role", "alert");
    error.textContent = "Выберите один вариант";
    error.hidden = true;
    fieldset.append(error);
  }
  return fieldset;
}

function fillSelect(select, values) {
  for (const [key, name] of Object.entries(values)) {
    select.append(new Option(name, key));
  }
}

function normalizeSearch(value) {
  return value.toLocaleLowerCase("ru").replaceAll("ё", "е").replace(/[·.'’\-]/gu, "").trim();
}

function renderCatalog() {
  const data = new FormData(filters);
  const query = normalizeSearch(data.get("query"));
  const genre = data.get("genre");
  const pace = data.get("pace");
  const results = catalog.filter(film =>
    normalizeSearch(film.title).includes(query) &&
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
    ? `Найдено: ${results.length} · Показаны ${start + 1}–${end}`
    : `Найдено: ${results.length}`;
  document.querySelector("#catalog-empty").hidden = results.length !== 0;
  catalogPagination.hidden = pages === 1;
  catalogPageLabel.textContent = `${catalogPage} из ${pages}`;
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
  if (maxDuration) labels.push(durations[maxDuration]);
  if (company) labels.push(companies[company]);
  document.querySelector("#refinement-count").textContent = labels.length ? ` · ${labels.length}` : "";
  document.querySelector("#refinement-summary").textContent = labels.length
    ? labels.join(" · ") : "Время и компания · необязательно";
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
  if (effectMatch) parts.push(`Для вашего пожелания «${effects[request.effect].toLowerCase()}»`);
  if (moodMatch) parts.push(`подходит под ${moods[request.mood].toLowerCase()} настроение`);
  if (genreMatches.length) parts.push(`жанр: ${genreMatches.map(genre => genres[genre].toLowerCase()).join(", ")}`);
  if (request.maxDuration) parts.push(`${formatDuration(film.duration)} — укладывается в ${request.maxDuration} минут`);
  if (request.company) parts.push({ solo: "для просмотра одному", friends: "для вечера с друзьями", family: "для просмотра с семьёй" }[request.company]);
  return parts.length ? `${parts.join(" · ")}.` : "Дополнительный вариант из каталога: точного совпадения с настроением и эффектом нет.";
}

function showPicks(event) {
  event.preventDefault();
  const invalid = ["mood", "effect"].filter(name => !validateQuestion(name));
  if (invalid.length) {
    document.querySelector(`#question-${invalid[0]} input`).focus();
    return;
  }
  const request = readRequest();
  const results = selectRecommendations(catalog, request);
  const summary = [moods[request.mood], effects[request.effect], ...request.selectedGenres.map(genre => genres[genre])];
  if (request.maxDuration) summary.push(durations[request.maxDuration]);
  if (request.company) summary.push(companies[request.company]);
  document.querySelector("#picks-summary").replaceChildren(...summary.map(text => {
    const tag = document.createElement("span");
    tag.className = "answer-tag";
    tag.textContent = text;
    return tag;
  }));
  const note = document.querySelector("#picks-note");
  note.hidden = !results.length || results.every(result => result.effectMatch && result.moodMatch);
  note.textContent = "Некоторые фильмы совпали с частью пожеланий. В карточках указано, что именно подошло. Ограничения по времени, компании и жанрам соблюдены.";
  document.querySelector("#picks-empty").hidden = results.length > 0;
  document.querySelector("#picks-actions").hidden = results.length === 0;
  picksGrid.replaceChildren(...results.map(result => makeCard({ film: result.film, matches: explainMatch(result, request) })));
  hasRecommendations = true;
  location.hash = "picks";
}

function moveToHeading(heading) {
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}

function route(focus) {
  const views = [...document.querySelectorAll(".view")];
  let selected = views.find(view => `#${view.id}` === location.hash) || views[0];
  if (selected.id === "picks" && !hasRecommendations) {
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
  choiceGroup({ label: "Какое у вас настроение?", name: "mood", choices: moods, required: true }),
  choiceGroup({ label: "Чего хочется от фильма?", name: "effect", choices: Object.fromEntries(Object.entries(effects).filter(([key]) => key !== "inspire")), required: true }),
  choiceGroup({ label: "Какие жанры вам нравятся?", name: "genre", choices: genres, type: "checkbox", help: "Можно выбрать несколько или пропустить" })
);
document.querySelector("#extra-questions").append(
  choiceGroup({ label: "Сколько времени есть на фильм?", name: "duration", choices: durations, initial: "", help: "При ограничении времени показываем фильмы с известной длительностью" }),
  choiceGroup({ label: "С кем будете смотреть?", name: "company", choices: companies, initial: "" })
);
fillSelect(document.querySelector("#genre-filter"), genres);
fillSelect(document.querySelector("#pace-filter"), paces);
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
