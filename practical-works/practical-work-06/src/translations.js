const messages = {
  ru: {
    labels: {
      genre: { comedy: "Комедия", drama: "Драма", scifi: "Фантастика", adventure: "Приключения", animation: "Анимация", mystery: "Детектив" },
      mood: { tired: "Усталое", calm: "Спокойное", energetic: "Бодрое", anxious: "Тревожное" },
      effect: { relax: "Расслабиться", laugh: "Посмеяться", energize: "Взбодриться", reflect: "Задуматься", inspire: "Вдохновиться" },
      pace: { calm: "Неспешный", moderate: "Умеренный", fast: "Динамичный" },
      duration: { "90": "До 90 минут", "120": "До 2 часов", "": "Неважно" },
      company: { solo: "Один", friends: "С друзьями", family: "С семьёй", "": "Неважно" }
    },
    companyInSentence: { solo: "одному", friends: "с друзьями", family: "с семьёй" },
    questions: {
      mood: "Какое у вас настроение?",
      effect: "Чего хочется от фильма?",
      genre: "Какие жанры вам нравятся?",
      duration: "Сколько времени есть на фильм?",
      company: "С кем будете смотреть?"
    },
    genreHelp: "Можно выбрать несколько или пропустить",
    durationHelp: "При ограничении времени показываем фильмы с известной длительностью",
    required: "Выберите один вариант",
    refinements: "Время и компания · необязательно",
    bookmark: "Избранное",
    addFavorite: "Добавить в избранное",
    removeFavorite: "Удалить из избранного",
    detailsEffect: list => `Подойдёт, если хочется ${list.join(" или ")}.`,
    detailsCompany: list => `Для просмотра: ${list.join(", ")}.`,
    count: total => `Найдено: ${total}`,
    range: (start, end) => `Показаны ${start}–${end}`,
    page: (current, total) => `${current} из ${total}`,
    why: "Почему подходит",
    matchEffect: effect => `Для вашего пожелания «${effect}»`,
    matchMood: mood => `Подходит под ${mood} настроение`,
    matchGenres: genres => `Жанр: ${genres}`,
    matchDuration: (duration, limit) => `${duration} — укладывается в ${limit} минут`,
    matchCompany: company => `Для просмотра ${company}`,
    fallback: "Дополнительный вариант из каталога: точного совпадения с настроением и эффектом нет.",
    partialMatch: "Некоторые фильмы совпали с частью пожеланий. В карточках указано, что именно подошло. Ограничения по времени, компании и жанрам соблюдены."
  }
};
