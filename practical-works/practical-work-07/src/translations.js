const messages = {
  ru: {
    siteTitle: "Кино по настроению",
    switchLanguage: "Переключить на английский",
    account: {
      signin: "Войти",
      signup: "Зарегистрироваться",
      mismatch: "Пароли должны совпадать",
      signinDone: "Демо-вход выполнен. Данные не сохранены.",
      signupDone: "Демо-регистрация завершена. Аккаунт не создан."
    },
    labels: {
      genre: { comedy: "Комедия", drama: "Драма", scifi: "Фантастика", adventure: "Приключения", animation: "Анимация", mystery: "Детектив" },
      mood: { tired: "Усталое", calm: "Спокойное", energetic: "Бодрое", anxious: "Тревожное" },
      effect: { relax: "Расслабиться", laugh: "Посмеяться", energize: "Взбодриться", reflect: "Задуматься", inspire: "Вдохновиться" },
      pace: { calm: "Неспешный", moderate: "Умеренный", fast: "Динамичный" },
      duration: { "90": "До 90 минут", "120": "До 2 часов", "": "Неважно" },
      runtime: { "90": "До 90 мин", "120": "91–120 мин", long: "Более 120 мин" },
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
  },
  en: {
    siteTitle: "Movies by Mood",
    switchLanguage: "Switch to Russian",
    account: {
      signin: "Sign in",
      signup: "Sign up",
      mismatch: "Passwords must match",
      signinDone: "Demo sign-in complete. Your details were discarded.",
      signupDone: "Demo sign-up complete. No account was created."
    },
    labels: {
      genre: { comedy: "Comedy", drama: "Drama", scifi: "Science fiction", adventure: "Adventure", animation: "Animation", mystery: "Mystery" },
      mood: { tired: "Tired", calm: "Calm", energetic: "Energetic", anxious: "Anxious" },
      effect: { relax: "Relax", laugh: "Laugh", energize: "Feel energized", reflect: "Reflect", inspire: "Feel inspired" },
      pace: { calm: "Slow", moderate: "Moderate", fast: "Fast" },
      duration: { "90": "Up to 90 minutes", "120": "Up to 2 hours", "": "Any runtime" },
      runtime: { "90": "Up to 90 minutes", "120": "91–120 minutes", long: "Over 120 minutes" },
      company: { solo: "On my own", friends: "With friends", family: "With family", "": "Anyone" }
    },
    companyInSentence: { solo: "on your own", friends: "with friends", family: "with family" },
    questions: {
      mood: "How are you feeling?",
      effect: "What do you want from the movie?",
      genre: "Which genres do you like?",
      duration: "How much time do you have?",
      company: "Who are you watching with?"
    },
    genreHelp: "Choose as many as you like or skip this question",
    durationHelp: "With a time limit, we only show movies with a known runtime",
    required: "Choose one option",
    refinements: "Time and company · optional",
    bookmark: "Favorites",
    addFavorite: "Add to favorites",
    removeFavorite: "Remove from favorites",
    detailsEffect: list => `A good fit if you want to ${list.join(" or ")}.`,
    detailsCompany: list => `Good for watching ${new Intl.ListFormat("en", { type: "disjunction" }).format(list)}.`,
    count: total => `Found: ${total}`,
    range: (start, end) => `Showing ${start}–${end}`,
    page: (current, total) => `${current} of ${total}`,
    why: "Why it fits",
    matchEffect: effect => `Fits your wish to ${effect}`,
    matchMood: mood => `Fits how you’re feeling (${mood})`,
    matchGenres: genres => `Matches your genres (${genres})`,
    matchDuration: (duration, limit) => `${duration} — within your ${limit}-minute limit`,
    matchCompany: company => `Good for watching ${company}`,
    fallback: "An extra pick from the catalog when there’s no close match for your mood and preferred effect.",
    partialMatch: "Some movies match part of your preferences. Each card explains what fits. Your runtime, company, and genre choices still apply."
  }
};
