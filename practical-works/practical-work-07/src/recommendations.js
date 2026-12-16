// Чистая функция: выбранные жанры, время и компания не ослабляются при ранжировании.
function selectRecommendations(films, { mood, effect, selectedGenres = [], maxDuration = 0, company = "" }) {
  if (!mood || !effect) return [];
  return films
    .filter(film =>
      !film.catalogOnly &&
      (!selectedGenres.length || selectedGenres.some(genre => film.genres.includes(genre))) &&
      (!maxDuration || (Number.isFinite(film.duration) && film.duration > 0 && film.duration <= maxDuration)) &&
      (!company || film.companies.includes(company)))
    .map(film => {
      const effectMatch = film.effects.includes(effect);
      const moodMatch = film.moods.includes(mood);
      const genreMatches = selectedGenres.filter(genre => film.genres.includes(genre));
      // Совпадение по эффекту важнее настроения и количества жанров вместе.
      return { film, effectMatch, moodMatch, genreMatches,
        score: Number(effectMatch) * 100 + Number(moodMatch) * 10 + genreMatches.length };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

function formatDuration(minutes, language = "ru") {
  if (!Number.isFinite(minutes) || minutes <= 0) return "";
  if (language === "en") {
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
  }
  const ending = minutes % 10;
  const word = minutes % 100 >= 11 && minutes % 100 <= 14 ? "минут" :
    ending === 1 ? "минута" : ending >= 2 && ending <= 4 ? "минуты" : "минут";
  return `${minutes} ${word}`;
}
