const refinements = document.querySelector("#refinements");

const preferences = document.querySelector("#preferences");
const featuredGrid = document.querySelector("#featured-grid");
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
const languageKey = "kino-po-nastroeniyu-language";
const languageButton = document.querySelector("#language");
const navigation = document.querySelector(".header-nav");
const navigationLinks = navigation.querySelectorAll("[data-route]");
const localizedNodes = [];
const filmById = new Map(catalog.map(film => [film.id, film]));
const featuredFilms = ["paddington", "walle", "mitty", "groundhog"].map(id => filmById.get(id));
const saved = readFavorites();
let language;
let copy;
let collator;
let activeFilm;
let detailTrigger;
let catalogPage = 1;
let submittedRequest;
let revealNewPicks = false;
let previousView = "home";

function readLanguage() {
  try {
    return localStorage.getItem(languageKey) === "en" ? "en" : "ru";
  } catch {
    return "ru";
  }
}

function translateText(element, getText) {
  localizedNodes.push(() => { element.textContent = getText(); });
}

function setLanguage(value) {
  language = value;
  copy = messages[value];
  collator = new Intl.Collator(value);
  document.documentElement.lang = value;
  document.title = copy.siteTitle;
  languageButton.setAttribute("aria-label", copy.switchLanguage);
  languageButton.title = copy.switchLanguage;
  localizedNodes.forEach(update => update());
  updateRefinements();
  renderFilms(featuredGrid, featuredFilms);
  renderCatalog();
  renderFavorites();
  if (submittedRequest) renderPicks(submittedRequest);
}

function filmText(film) {
  return language === "en" ? catalogEnglish[film.id] : film;
}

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
  button.setAttribute("aria-label", `${copy.bookmark} — ${filmText(film).title}`);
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
  const { title, description } = filmText(film);
  const genres = film.genres.map(genre => copy.labels.genre[genre]).join(", ");
  document.querySelector("#detail-title").textContent = title;
  document.querySelector("#detail-meta").textContent =
    [genres, formatDuration(film.duration, language)].filter(Boolean).join(" · ");
  document.querySelector("#detail-description").textContent = description;
  const detailEffects = document.querySelector("#detail-effects");
  detailEffects.hidden = !film.effects.length;
  detailEffects.textContent = copy.detailsEffect(
    film.effects.map(effect => copy.labels.effect[effect].toLowerCase()));
  const detailCompany = document.querySelector("#detail-company");
  detailCompany.hidden = !film.companies.length;
  detailCompany.textContent = copy.detailsCompany(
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
  const meta = card.querySelector(".film-meta");
  meta.textContent = formatDuration(film.duration, language);
  meta.hidden = !meta.textContent;
  for (const genre of film.genres) {
    const tag = document.createElement("span");
    tag.dataset.genre = genre;
    tag.textContent = copy.labels.genre[genre];
    card.querySelector(".film-genres").append(tag);
  }
  const text = filmText(film);
  card.querySelector(".film-reason").textContent = text.description;
  const title = card.querySelector(".film-title");
  title.textContent = text.title;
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

function choiceGroup({ name, choices = Object.keys(messages.ru.labels[name]), type = "radio", required = false, initial, help, helpAfterChoices = false }) {
  const fieldset = document.createElement("fieldset");
  fieldset.id = `question-${name}`;
  const legend = document.createElement("legend");
  translateText(legend, () => `${copy.questions[name]}${required ? " *" : ""}`);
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
    translateText(label, () => copy.labels[name][value]);
    option.append(input, label);
    list.append(option);
  }
  fieldset.append(legend, list);
  if (help) {
    const hint = document.createElement("p");
    hint.id = `help-${name}`;
    hint.className = "question-help";
    translateText(hint, () => copy[help]);
    fieldset.setAttribute("aria-describedby", hint.id);
    fieldset.insertBefore(hint, helpAfterChoices ? null : list);
  }
  if (required) {
    const error = document.createElement("p");
    error.id = `error-${name}`;
    error.className = "field-error";
    error.setAttribute("role", "alert");
    translateText(error, () => copy.required);
    error.hidden = true;
    fieldset.append(error);
  }
  return fieldset;
}

function fillSelect(id, group, keys = Object.keys(messages.ru.labels[group])) {
  const select = document.querySelector(id);
  for (const key of keys) {
    const option = new Option("", key);
    translateText(option, () => copy.labels[group][key]);
    select.append(option);
  }
}

function normalizeSearch(value) {
  return value.toLowerCase().replaceAll("ё", "е").normalize("NFD")
    .replace(/(\p{Script=Latin})\p{Mark}+/gu, "$1").normalize("NFC")
    .replace(/[·.'’\-]/gu, "").trim();
}

function matchesRuntime(minutes, runtime) {
  if (!runtime) return true;
  if (minutes === null) return false;
  if (runtime === "90") return minutes <= 90;
  if (runtime === "120") return minutes > 90 && minutes <= 120;
  return minutes > 120;
}

function renderCatalog() {
  const data = new FormData(filters);
  const query = normalizeSearch(data.get("query"));
  const genre = data.get("genre");
  const pace = data.get("pace");
  const runtime = data.get("runtime");
  const company = data.get("company");
  const effect = data.get("effect");
  const results = catalog.filter(film =>
    (!query || normalizeSearch(film.title).includes(query) || normalizeSearch(catalogEnglish[film.id].title).includes(query)) &&
    (!genre || film.genres.includes(genre)) &&
    (!pace || film.pace === pace) &&
    matchesRuntime(film.duration, runtime) &&
    (!company || film.companies.includes(company)) &&
    (!effect || film.effects.includes(effect))
  );
  if (data.get("sort") === "title") {
    results.sort((a, b) => collator.compare(filmText(a).title, filmText(b).title));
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
  if (request.maxDuration) parts.push(copy.matchDuration(formatDuration(film.duration, language), request.maxDuration));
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
  revealNewPicks = true;
  location.hash = "picks";
}

function revealPicks() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const [index, card] of Array.from(picksGrid.children).entries()) {
    card.animate(
      [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 320, delay: index * 55, easing: "ease-out", fill: "backwards" }
    );
  }
}

function moveToHeading(heading) {
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}

function setupAccountDemo() {
  const opener = document.querySelector("#open-account");
  const accountDialog = document.querySelector("#account-dialog");
  const form = accountDialog.querySelector("#account-form");
  const password = form.querySelector("#account-password");
  const confirmation = form.querySelector("#account-confirmation");
  const submit = form.querySelector("#account-submit");
  const status = accountDialog.querySelector(".account-status");
  const modeButtons = accountDialog.querySelectorAll("[data-account-mode]");
  const signupFields = form.querySelectorAll("[data-signup-only]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let mode = "signin";
  let resizeAnimation;

  function clearForm() {
    form.reset();
    confirmation.setCustomValidity("");
    status.textContent = "";
  }

  function setMode(value) {
    const previousHeight = accountDialog.getBoundingClientRect().height;
    resizeAnimation?.cancel();
    mode = value;
    clearForm();
    const signingUp = mode === "signup";
    for (const field of signupFields) {
      field.hidden = !signingUp;
      field.querySelector("input").disabled = !signingUp;
    }
    for (const button of modeButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.accountMode === mode));
    }
    submit.textContent = copy.account[mode];

    if (!accountDialog.open || reducedMotion.matches) return;
    const nextHeight = accountDialog.getBoundingClientRect().height;
    if (previousHeight === nextHeight) return;
    resizeAnimation = accountDialog.animate({
      height: [`${previousHeight}px`, `${nextHeight}px`],
      overflow: ["clip", "clip"]
    }, { duration: 240, easing: "ease-in-out" });
  }

  opener.addEventListener("click", () => {
    setMode("signin");
    accountDialog.showModal();
  });
  for (const button of modeButtons) {
    button.addEventListener("click", () => {
      if (button.dataset.accountMode !== mode) setMode(button.dataset.accountMode);
    });
  }
  form.addEventListener("input", () => {
    confirmation.setCustomValidity("");
    status.textContent = "";
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (mode === "signup" && password.value !== confirmation.value) {
      confirmation.setCustomValidity(copy.account.mismatch);
      confirmation.reportValidity();
      return;
    }
    clearForm();
    status.textContent = mode === "signup" ? copy.account.signupDone : copy.account.signinDone;
  });
  accountDialog.addEventListener("close", () => {
    resizeAnimation?.cancel();
    clearForm();
  });
}

function updateNavigationIndicator() {
  const activeLink = navigation.querySelector('[aria-current="page"]');
  const navBounds = navigation.getBoundingClientRect();
  const linkBounds = activeLink.getBoundingClientRect();
  navigation.style.setProperty("--nav-indicator-x", `${linkBounds.left - navBounds.left}px`);
  navigation.style.setProperty("--nav-indicator-y", `${linkBounds.top - navBounds.top}px`);
  navigation.style.setProperty("--nav-indicator-width", `${linkBounds.width}px`);
  navigation.style.setProperty("--nav-indicator-height", `${linkBounds.height}px`);
  navigation.setAttribute("data-indicator-ready", "");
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
  for (const link of navigationLinks) {
    if (link.dataset.route === (selected.dataset.tab || selected.id)) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
  updateNavigationIndicator();
  if (focus) {
    window.scrollTo(0, 0);
    selected.querySelector("h1").focus({ preventScroll: true });
  }
  if (selected.id === "picks" && revealNewPicks) {
    revealNewPicks = false;
    revealPicks();
  }
}

for (const element of document.querySelectorAll("[data-en]")) {
  const russian = element.textContent;
  translateText(element, () => language === "en" ? element.dataset.en : russian);
}
for (const attribute of ["aria-label", "placeholder"]) {
  for (const element of document.querySelectorAll(`[data-en-${attribute}]`)) {
    const russian = element.getAttribute(attribute);
    const english = element.getAttribute(`data-en-${attribute}`);
    localizedNodes.push(() => element.setAttribute(attribute, language === "en" ? english : russian));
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
fillSelect("#runtime-filter", "runtime");
fillSelect("#pace-filter", "pace");
fillSelect("#company-filter", "company", ["friends", "family"]);
fillSelect("#effect-filter", "effect");
setLanguage(readLanguage());
// A new load starts at the landing page. Hashes track navigation in this session.
if (location.hash) {
  const url = new URL(location.href);
  url.hash = "";
  history.replaceState(history.state, "", url);
}
route(false);
setupAccountDemo();

const navigationObserver = new ResizeObserver(updateNavigationIndicator);
navigationObserver.observe(navigation);
for (const link of navigationLinks) navigationObserver.observe(link);

window.addEventListener("hashchange", () => route(true));
languageButton.addEventListener("click", () => {
  setLanguage(language === "ru" ? "en" : "ru");
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // The current tab still uses the selected language.
  }
});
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
