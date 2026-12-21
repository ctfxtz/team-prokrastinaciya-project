// Длительности версий со страниц студий, дистрибьюторов и кинопоказов.
// Источники: ../assets/catalog-sources.md.
// null означает отсутствие проверенной длительности, а не нулевую длину фильма.
const verifiedDurations = {
  "paddington": [104, "https://cinema.ucla.edu/events/paddington-2-01-28-24/"],
  "source-code": [94, "https://www.swank.com/k-12-schools/details/22734-source-code"],
  "clue": [94, "https://www.swank.com/movie-events/details/16500-clue"],
  "chef": [114, "https://www.americangenrefilm.com/theatrical-film-catalog/chef/"],
  "truman": [103, "https://www.swank.com/correctional/details/18271-the-truman-show"],
  "before-sunset": [80, "https://www.filmlinc.org/films/before-sunset/"],
  "toy-story": [85, "https://movies.disney.com/toy-story"],
  "ratatouille": [111, "https://movies.disney.com/ratatouille"],
  "inside-out": [95, "https://movies.disney.com/inside-out"],
  "lion-king": [94, "https://movies.disney.com/the-lion-king"],
  "mulan": [87, "https://movies.disney.com/mulan"],
  "aladdin": [90, "https://movies.disney.com/aladdin"],
  "monsters-inc": [95, "https://movies.disney.com/monsters-inc"],
  "tangled": [100, "https://movies.disney.com/tangled"],
  "zootopia": [108, "https://movies.disney.com/zootopia"],
  "frozen": [102, "https://movies.disney.com/frozen"],
  "moana": [107, "https://movies.disney.com/moana"],
  "coco": [106, "https://movies.disney.com/coco"],
  "lilo-stitch": [92, "https://movies.disney.com/lilo-stitch"],
  "shrek": [90, "https://www.dreamworks.com/movies/shrek"],
  "shrek-2": [93, "https://www.dreamworks.com/movies/shrek-2"],
  "madagascar": [86, "https://www.dreamworks.com/movies/madagascar"],
  "kung-fu-panda": [92, "https://www.dreamworks.com/movies/kung-fu-panda"],
  "kung-fu-panda-2": [92, "https://www.dreamworks.com/movies/kung-fu-panda-2"],
  "dragon": [98, "https://www.dreamworks.com/movies/how-to-train-your-dragon"],
  "megamind": [95, "https://www.dreamworks.com/movies/megamind"],
  "the-croods": [98, "https://www.dreamworks.com/movies/the-croods"],
  "groundhog": [101, "https://www.swank.com/k-12-schools/details/17965-groundhog-day"],
  "arrival": [116, "https://www.bbfc.co.uk/release/arrival-q29sbgvjdglvbjpwwc00mzi3nti"],
  "martian": [141, "https://www.swank.com/public-libraries/details/60427-the-martian"],
  "future": [115, "https://www.universalpicturesathome.com/press-release/back-to-the-future-40th-anniversary-press-release"],
  "walle": [98, "https://www.criterion.com/films/33246-walle"],
  "interstellar": [169, "https://www.swank.com/residence-life-cinema/details/27827-interstellar"],
  "soul": [100, "https://movies.disney.com/soul"],
  "luca": [95, "https://movies.disney.com/luca"],
  "turning-red": [100, "https://movies.disney.com/turning-red"],
  "puss-last-wish": [102, "https://bfidatadigipres.github.io/pdf/2023-06-25-puss-in-boots.pdf"],
  "past-lives": [106, "https://www.nziff.co.nz/2023/film/past-lives/"],
  "perfect-days": [124, "https://www.kviff.com/en/programme/film/63/41092-perfect-days"],
  "back-to-future-2": [107, "https://www.universalpicturesathome.com/press-release/back-to-the-future-40th-anniversary-press-release"],
  "back-to-future-3": [118, "https://www.universalpicturesathome.com/press-release/back-to-the-future-40th-anniversary-press-release"],
  "wild-robot": [102, "https://dgrtc.segob.gob.mx/work/models/DGRTC/Documentos/pdf/Peliculas%20autorizadas/PeliculasAutorizadasSeptiembre2024.pdf#page=10"],
  "inside-out-2": [96, "https://movies.disney.com/inside-out-2"],
  "zootopia-2": [108, "https://movies.disney.com/zootopia-2"],
  "moana-2": [100, "https://movies.disney.com/moana-2"],
  "elio": [99, "https://movies.disney.com/elio"],
  "wish": [95, "https://movies.disney.com/wish"],
  "strange-world": [107, "https://movies.disney.com/strange-world"],
  "lightyear": [100, "https://movies.disney.com/lightyear"],
  "paddington-peru": [106, "https://www.swank.com/campgrounds/details/78027-paddington-in-peru"],
  "the-fall-guy": [126, "https://www.universalpicturesathome.com/movies/the-fall-guy-2024"],
  "fantastic-mr-fox": [87, "https://www.criterion.com/films/28565-fantastic-mr-fox"],
  "marcel-the-shell": [90, "https://mentalhealthfilmfest.sg/marcel-the-shell-with-shoes-on"]
};

// Ситуации просмотра — редакционные метки учебного каталога.
// Для компании друзей выбираем комедии, приключения, фантастику и анимацию.
// Семейный просмотр отмечен отдельно, без вывода из жанра или длительности.
const familyFilms = new Set([
  "toy-story", "ratatouille", "inside-out", "lion-king", "mulan", "aladdin", "monsters-inc",
  "tangled", "zootopia", "frozen", "moana", "coco", "lilo-stitch", "shrek", "shrek-2",
  "madagascar", "kung-fu-panda", "kung-fu-panda-2", "dragon", "megamind", "the-croods",
  "paddington", "museum", "walle", "up", "toy-story-2",
  "toy-story-3", "toy-story-4", "finding-nemo", "finding-dory", "incredibles", "incredibles-2",
  "cars", "monsters-university", "luca", "elemental", "big-hero", "wreck-it-ralph",
  "encanto", "home-alone", "home-alone-2", "jumanji", "mary-poppins", "totoro", "ponyo",
  "wild-robot", "inside-out-2", "zootopia-2", "moana-2", "elio", "wish", "strange-world",
  "lightyear", "paddington-peru", "fantastic-mr-fox", "marcel-the-shell"
]);

for (const film of catalog) {
  const details = verifiedDurations[film.id];
  film.duration = details?.[0] ?? null;
  film.durationSource = details?.[1] ?? null;
  film.companies = ["solo"];
  if (film.genres.some(genre => ["comedy", "adventure", "scifi", "animation"].includes(genre))) {
    film.companies.push("friends");
  }
  if (familyFilms.has(film.id)) film.companies.push("family");
}
