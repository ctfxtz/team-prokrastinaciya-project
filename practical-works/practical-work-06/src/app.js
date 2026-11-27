const genres = {
  comedy: "Комедия",
  drama: "Драма",
  scifi: "Фантастика",
  adventure: "Приключения",
  animation: "Анимация",
  mystery: "Детектив"
};
const moods = {
  tired: "Уставшее",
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
  updateDetailSave();
  dialog.showModal();
}

function metadata(film) {
  return `${film.genres.map(genre => genres[genre]).join(", ")} · ${paces[film.pace]} темп`;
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

function choiceGroup({ label, name, choices, type = "radio", required = false, initial }) {
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = label;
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
    input.checked = value === initial;
    option.append(input, text);
    list.append(option);
  }
  fieldset.append(legend, list);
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

function rankFilm(film, { mood, effect, selectedGenres, pace }) {
  const matches = [];
  let score = 0;
  if (film.effects.includes(effect)) {
    score += 4;
    matches.push(`поможет ${effects[effect].toLowerCase()}`);
  }
  if (film.moods.includes(mood)) {
    score += 2;
    matches.push("подходит к настроению");
  }
  const genreMatches = selectedGenres.filter(genre => film.genres.includes(genre));
  if (genreMatches.length) {
    score += genreMatches.length;
    matches.push(genreMatches.map(genre => genres[genre].toLowerCase()).join(", "));
  }
  if (pace) matches.push(`${paces[pace].toLowerCase()} темп`);
  return {
    film,
    score,
    matches: matches.length ? `Почему в подборке: ${matches.join(" · ")}.` : "Дополнительный вариант из каталога."
  };
}

function showPicks(event) {
  event.preventDefault();
  const data = new FormData(preferences);
  const mood = data.get("mood");
  const effect = data.get("effect");
  const pace = data.get("pace");
  const selectedGenres = data.getAll("genre");
  const results = catalog
    .filter(film => (!pace || film.pace === pace) &&
      (!selectedGenres.length || selectedGenres.some(genre => film.genres.includes(genre))))
    .map(film => rankFilm(film, { mood, effect, pace, selectedGenres }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const summary = [moods[mood], effects[effect], ...selectedGenres.map(genre => genres[genre])];
  if (pace) summary.push(`${paces[pace]} темп`);
  document.querySelector("#picks-summary").textContent = summary.join(" · ");
  const heading = document.querySelector("#picks-title");
  const note = document.querySelector("#picks-note");
  const effectCount = results.filter(({ film }) => film.effects.includes(effect)).length;
  note.hidden = results.length > 0 && effectCount === results.length;
  note.textContent = results.length
    ? "Часть вариантов подобрана по остальным ответам. Совпадения указаны в карточках."
    : "Для такой комбинации жанра и темпа пока нет фильмов. Попробуйте изменить один из параметров.";
  if (results.length && effectCount === 0) {
    note.textContent = "В этих фильмах нет выбранного эффекта. Подборка учитывает остальные ответы.";
  }
  picksGrid.replaceChildren(...results.map(makeCard));
  document.querySelector("#picks").hidden = false;
  moveToHeading(heading);
}

function moveToHeading(heading) {
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}

function route(focus) {
  const views = [...document.querySelectorAll(".view")];
  const selected = views.find(view => `#${view.id}` === location.hash) || views[0];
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
  choiceGroup({ label: "Чего хочется от фильма?", name: "effect", choices: effects, required: true }),
  choiceGroup({ label: "Жанры", name: "genre", choices: genres, type: "checkbox" }),
  choiceGroup({ label: "Темп", name: "pace", choices: { "": "Любой", ...paces }, initial: "" })
);
fillSelect(document.querySelector("#genre-filter"), genres);
fillSelect(document.querySelector("#pace-filter"), paces);
renderFilms(document.querySelector("#featured-grid"), ["paddington", "walle", "mitty", "groundhog"].map(id => filmById.get(id)));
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
