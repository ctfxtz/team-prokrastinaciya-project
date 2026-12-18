const catalog = [
  {
    id: "terminator",
    title: "Терминатор",
    genres: ["scifi"],
    moods: ["anxious"],
    effects: ["relax"],
    pace: "fast",
    description: "Приключение человекоподобного робота между временами",
  },
  {
    id: "paddington",
    title: "Приключения Паддингтона 2",
    genres: ["comedy"],
    moods: ["tired","anxious"],
    effects: ["relax","laugh"],
    pace: "calm",
    description: "Добрый юмор и уютная история для спокойного вечера."
  },
  {
    id: "chef",
    title: "Повар на колёсах",
    genres: ["comedy","drama"],
    moods: ["tired","calm"],
    effects: ["relax"],
    pace: "calm",
    description: "Тёплая история о семье, уличной еде и путешествии."
  },
  {
    id: "school-of-rock",
    title: "Школа рока",
    genres: ["comedy"],
    moods: ["energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Репетиции рок-группы и школьные проделки задают бодрый темп."
  },
  {
    id: "museum",
    title: "Ночь в музее",
    genres: ["adventure","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Ожившие экспонаты превращают тихую ночную смену в череду смешных приключений."
  },
  {
    id: "amelie",
    title: "Амели",
    genres: ["comedy"],
    moods: ["calm","anxious"],
    effects: ["relax"],
    pace: "calm",
    description: "Добрые поступки и внимание к мелочам подходят для неспешного просмотра."
  },
  {
    id: "groundhog",
    title: "День сурка",
    genres: ["comedy","scifi"],
    moods: ["calm","tired"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Один и тот же день повторяется, а поступки героя меняются. Есть и юмор, и повод задуматься о привычках."
  },
  {
    id: "pursuit",
    title: "В погоне за счастьем",
    genres: ["drama"],
    moods: ["calm","energetic"],
    effects: ["reflect","energize"],
    pace: "moderate",
    description: "История отца и сына показывает, как упорство помогает пережить трудный период."
  },
  {
    id: "october",
    title: "Октябрьское небо",
    genres: ["drama"],
    moods: ["calm","anxious"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "История школьника, увлёкшегося ракетами, даёт повод подумать о выборе своего пути."
  },
  {
    id: "arrival",
    title: "Прибытие",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Медленный темп оставляет время подумать о том, как язык меняет наше восприятие."
  },
  {
    id: "martian",
    title: "Марсианин",
    genres: ["scifi"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "moderate",
    description: "Герой решает одну задачу за другой, чтобы выжить на Марсе. За его находчивостью интересно наблюдать."
  },
  {
    id: "future",
    title: "Назад в будущее",
    genres: ["adventure","scifi","comedy"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Путешествие во времени держит высокий темп, а встречи героя с молодыми родителями добавляют юмора."
  },
  {
    id: "walle",
    title: "ВАЛЛ·И",
    genres: ["animation","scifi"],
    moods: ["anxious","tired"],
    effects: ["relax","reflect"],
    pace: "calm",
    description: "Неспешная история двух роботов сочетает тёплые моменты с размышлением о будущем."
  },
  {
    id: "ratatouille",
    title: "Рататуй",
    genres: ["animation","comedy"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","laugh","inspire"],
    pace: "moderate",
    description: "Крысёнок Реми мечтает готовить в парижском ресторане. Уютная история о том, как найти своё дело."
  },
  {
    id: "up",
    title: "Вверх",
    genres: ["animation","adventure"],
    moods: ["calm","energetic"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Пожилой Карл поднимает дом в воздух с помощью шаров и отправляется в путешествие вместе с мальчиком Расселом."
  },
  {
    id: "inside-out",
    title: "Головоломка",
    genres: ["animation","comedy"],
    moods: ["anxious","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Эмоции Райли пытаются помочь ей освоиться после переезда. История показывает, зачем человеку нужна даже грусть."
  },
  {
    id: "dragon",
    title: "Как приручить дракона",
    genres: ["animation","adventure"],
    moods: ["energetic","anxious"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Юный викинг Иккинг знакомится с драконом и пересматривает привычки своего племени."
  },
  {
    id: "coco",
    title: "Тайна Коко",
    genres: ["animation","adventure"],
    moods: ["calm","tired"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Мигель попадает в мир предков и узнаёт, как музыка связана с историей его семьи."
  },
  {
    id: "interstellar",
    title: "Интерстеллар",
    genres: ["scifi","drama"],
    moods: ["calm","energetic"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Космическая экспедиция ищет новый дом для человечества. В центре истории — связь отца и дочери."
  },
  {
    id: "inception",
    title: "Начало",
    genres: ["scifi","adventure"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Команда проникает в сны, чтобы внедрить идею. За уровнями сна интересно следить, как за деталями головоломки."
  },
  {
    id: "truman",
    title: "Шоу Трумана",
    genres: ["drama","comedy"],
    moods: ["calm","anxious"],
    effects: ["reflect"],
    pace: "calm",
    description: "Труман замечает странности в окружающем мире и начинает сомневаться в том, насколько самостоятельно он живёт."
  },
  {
    id: "mitty",
    title: "Невероятная жизнь Уолтера Митти",
    genres: ["adventure","comedy"],
    moods: ["tired","anxious"],
    effects: ["inspire","relax"],
    pace: "moderate",
    description: "Мечтательный сотрудник журнала отправляется на поиски пропавшего кадра. Путешествие помогает ему решиться на перемены."
  },
  {
    id: "knives-out",
    title: "Достать ножи",
    genres: ["mystery","comedy"],
    moods: ["energetic","calm"],
    effects: ["energize","laugh","reflect"],
    pace: "fast",
    description: "Детектив расследует смерть писателя. Противоречивые рассказы родственников складываются в головоломку."
  },
  {
    id: "zootopia",
    title: "Зверополис",
    genres: ["animation","mystery","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Крольчиха-полицейская и лис расследуют исчезновения в большом городе. Детективная линия чередуется с юмором."
  },
  {
    id: "raiders",
    title: "Индиана Джонс: В поисках утраченного ковчега",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Археолог отправляется за древним артефактом. Поиски превращаются в череду погонь и ловушек."
  },
  {
    id: "bruce-almighty",
    title: "Брюс Всемогущий",
    genres: ["comedy"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Тележурналист получает божественные силы и пытается навести порядок в личной жизни."
  },
  {
    id: "liar-liar",
    title: "Лжец, лжец",
    genres: ["comedy"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Адвокат на целый день теряет способность лгать перед важным судебным заседанием."
  },
  {
    id: "yes-man",
    title: "Всегда говори «да»",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","relax"],
    pace: "moderate",
    description: "После необычного семинара банковский работник начинает соглашаться на любые предложения."
  },
  {
    id: "mr-bean-holiday",
    title: "Мистер Бин на отдыхе",
    genres: ["comedy","adventure"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Поездка на юг Франции превращается в череду недоразумений с камерой, поездом и чужим ребёнком."
  },
  {
    id: "johnny-english",
    title: "Агент Джонни Инглиш",
    genres: ["comedy","adventure"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Неуклюжему британскому агенту поручают расследовать кражу королевских драгоценностей."
  },
  {
    id: "get-smart",
    title: "Напряги извилины",
    genres: ["comedy","adventure"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Бывший аналитик становится полевым агентом и получает первое опасное задание."
  },
  {
    id: "pink-panther",
    title: "Розовая пантера",
    genres: ["comedy","mystery"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Инспектор Клузо разыскивает пропавший бриллиант и подозревает всех подряд."
  },
  {
    id: "dumb-dumber",
    title: "Тупой и ещё тупее",
    genres: ["comedy","adventure"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Двое друзей отправляются через всю страну, чтобы вернуть незнакомке её чемодан."
  },
  {
    id: "mask",
    title: "Маска",
    genres: ["comedy","scifi"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Робкий банковский служащий находит маску, которая превращает его в героя мультяшных выходок."
  },
  {
    id: "ace-ventura",
    title: "Эйс Вентура: Розыск домашних животных",
    genres: ["comedy","mystery"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Частный сыщик берётся за дело о похищении дельфина, талисмана футбольной команды."
  },
  {
    id: "home-alone",
    title: "Один дома",
    genres: ["comedy"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Оставшийся дома на Рождество Кевин защищает дом от двух грабителей."
  },
  {
    id: "home-alone-2",
    title: "Один дома 2: Затерянный в Нью-Йорке",
    genres: ["comedy"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Кевин случайно улетает в Нью-Йорк, заселяется в отель и снова встречает знакомых грабителей."
  },
  {
    id: "mrs-doubtfire",
    title: "Миссис Даутфайр",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "После развода отец переодевается в пожилую няню, чтобы чаще видеться с детьми."
  },
  {
    id: "father-of-the-bride",
    title: "Отец невесты",
    genres: ["comedy"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","laugh"],
    pace: "calm",
    description: "Отец пытается привыкнуть к мысли о скорой свадьбе дочери и разобраться со свадебными хлопотами."
  },
  {
    id: "big",
    title: "Большой",
    genres: ["comedy","scifi"],
    moods: ["tired","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Мальчик загадывает желание вырасти и наутро просыпается в теле взрослого."
  },
  {
    id: "the-intern",
    title: "Стажёр",
    genres: ["comedy","drama"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","laugh"],
    pace: "calm",
    description: "Пенсионер устраивается стажёром в онлайн-магазин одежды и знакомится с его основательницей."
  },
  {
    id: "legally-blonde",
    title: "Блондинка в законе",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","inspire"],
    pace: "moderate",
    description: "Эль Вудс поступает на юридический факультет и обнаруживает, что её способности там пригодятся."
  },
  {
    id: "devil-wears-prada",
    title: "Дьявол носит Prada",
    genres: ["comedy","drama"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Начинающая журналистка становится ассистенткой влиятельной редакторки модного журнала."
  },
  {
    id: "proposal",
    title: "Предложение",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","relax"],
    pace: "moderate",
    description: "Редакторка уговаривает ассистента объявить о помолвке и едет знакомиться с его семьёй."
  },
  {
    id: "miss-congeniality",
    title: "Мисс Конгениальность",
    genres: ["comedy"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Агент ФБР работает под прикрытием на конкурсе красоты."
  },
  {
    id: "13-going-on-30",
    title: "Из 13 в 30",
    genres: ["comedy","scifi"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Школьница загадывает желание стать взрослой и внезапно оказывается в будущем."
  },
  {
    id: "freaky-friday",
    title: "Чумовая пятница",
    genres: ["comedy","scifi"],
    moods: ["tired","calm"],
    effects: ["laugh","relax"],
    pace: "moderate",
    description: "Мать и дочь-подросток меняются телами накануне важного семейного дня."
  },
  {
    id: "radio-day",
    title: "День радио",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Сотрудники радиостанции пытаются заполнить эфир вымышленной спасательной операцией."
  },
  {
    id: "election-day",
    title: "День выборов",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Команда с радиостанции отправляется по Волге, чтобы вести избирательную кампанию."
  },
  {
    id: "men-talk",
    title: "О чём говорят мужчины",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Четверо друзей едут на машине в Одессу и обсуждают отношения и взрослую жизнь."
  },
  {
    id: "office-romance",
    title: "Служебный роман",
    genres: ["comedy","drama"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","laugh"],
    pace: "calm",
    description: "Робкий сотрудник статистического учреждения пытается найти общий язык со строгой начальницей."
  },
  {
    id: "diamond-arm",
    title: "Бриллиантовая рука",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Турист случайно получает гипс, в котором контрабандисты спрятали драгоценности."
  },
  {
    id: "operation-y",
    title: "Операция «Ы» и другие приключения Шурика",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Студент Шурик попадает в три комические истории о подработке, экзаменах и ночной охране."
  },
  {
    id: "caucasian-captive",
    title: "Кавказская пленница, или Новые приключения Шурика",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Шурик приезжает собирать фольклор и по ошибке помогает в похищении студентки Нины."
  },
  {
    id: "ivan-vasilievich",
    title: "Иван Васильевич меняет профессию",
    genres: ["comedy","scifi"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Из-за сбоя машины времени царь и управдом меняются местами."
  },
  {
    id: "gentlemen-fortune",
    title: "Джентльмены удачи",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh"],
    pace: "moderate",
    description: "Заведующий детсадом выдаёт себя за преступника, чтобы выяснить, где спрятан похищенный шлем."
  },
  {
    id: "bachelor-party",
    title: "Мальчишник в Вегасе",
    genres: ["comedy"],
    moods: ["tired","energetic"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "После вечеринки трое друзей восстанавливают события прошедшей ночи и ищут пропавшего жениха."
  },
  {
    id: "be-kind-rewind",
    title: "Перемотка",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Двое знакомых случайно стирают кассеты видеопроката и начинают самостоятельно переснимать фильмы."
  },
  {
    id: "hundred-foot",
    title: "Пряности и страсти",
    genres: ["comedy","drama"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","laugh"],
    pace: "calm",
    description: "Семья открывает индийский ресторан напротив известного французского заведения."
  },
  {
    id: "julie-julia",
    title: "Джули и Джулия: Готовим счастье по рецепту",
    genres: ["comedy","drama"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","laugh"],
    pace: "calm",
    description: "Офисная работница решает за год приготовить блюда из книги Джулии Чайлд."
  },
  {
    id: "mamma-mia",
    title: "Мамма миа!",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","relax"],
    pace: "moderate",
    description: "Невеста приглашает на остров троих мужчин, каждый из которых может оказаться её отцом."
  },
  {
    id: "sister-act",
    title: "Действуй, сестра!",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","inspire"],
    pace: "moderate",
    description: "Певица скрывается в монастыре и берётся руководить местным хором."
  },
  {
    id: "princess-diaries",
    title: "Как стать принцессой",
    genres: ["comedy"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","laugh"],
    pace: "calm",
    description: "Подросток из Сан-Франциско узнаёт, что может унаследовать трон небольшой страны."
  },
  {
    id: "eurovision",
    title: "Евровидение: История огненной саги",
    genres: ["comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","inspire"],
    pace: "moderate",
    description: "Два музыканта из маленького исландского города получают возможность выступить на большом конкурсе."
  },
  {
    id: "enchanted",
    title: "Зачарованная",
    genres: ["comedy","adventure"],
    moods: ["tired","calm"],
    effects: ["laugh","relax"],
    pace: "moderate",
    description: "Героиня рисованной сказки попадает в современный Нью-Йорк, где привычные сказочные правила дают сбой."
  },
  {
    id: "toy-story",
    title: "История игрушек",
    genres: ["animation","comedy"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Ковбой Вуди ревнует хозяина к новому космонавту, пока оба не оказываются вдали от дома."
  },
  {
    id: "toy-story-2",
    title: "История игрушек 2",
    genres: ["animation","comedy"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Вуди попадает к коллекционеру, а друзья отправляются спасать его."
  },
  {
    id: "toy-story-3",
    title: "История игрушек: Большой побег",
    genres: ["animation"],
    moods: ["tired","calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Подросший Энди собирается в колледж, а его игрушки оказываются в детском саду."
  },
  {
    id: "toy-story-4",
    title: "История игрушек 4",
    genres: ["animation"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Вуди помогает новой игрушке привыкнуть к своей роли и встречает старую знакомую."
  },
  {
    id: "monsters-inc",
    title: "Корпорация монстров",
    genres: ["animation","comedy"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Два сотрудника фабрики испуга пытаются вернуть человеческую девочку домой."
  },
  {
    id: "monsters-university",
    title: "Университет монстров",
    genres: ["animation","comedy"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Майк и Салли знакомятся в университете и попадают в одну команду на соревнованиях."
  },
  {
    id: "finding-nemo",
    title: "В поисках Немо",
    genres: ["animation","adventure"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Рыба-клоун Марлин пересекает океан, чтобы отыскать сына."
  },
  {
    id: "finding-dory",
    title: "В поисках Дори",
    genres: ["animation","adventure"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Забывчивая Дори вспоминает детали детства и отправляется на поиски родителей."
  },
  {
    id: "incredibles",
    title: "Суперсемейка",
    genres: ["animation","adventure"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Семья скрывает сверхспособности, пока загадочное предложение не возвращает отца к прежней работе."
  },
  {
    id: "incredibles-2",
    title: "Суперсемейка 2",
    genres: ["animation","adventure"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Эластика берётся вернуть героям доверие общества, а Боб остаётся дома с детьми."
  },
  {
    id: "cars",
    title: "Тачки",
    genres: ["animation"],
    moods: ["tired","calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Гоночная машина застревает в маленьком городе и знакомится с его жителями."
  },
  {
    id: "soul",
    title: "Душа",
    genres: ["animation","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Джазовый музыкант пытается вернуться к жизни и помогает другой душе найти причину жить."
  },
  {
    id: "luca",
    title: "Лука",
    genres: ["animation"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Два морских чудовища выдают себя за людей в прибрежном итальянском городке."
  },
  {
    id: "turning-red",
    title: "Я краснею",
    genres: ["animation"],
    moods: ["calm","anxious"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Тринадцатилетняя Мэй превращается в красную панду, когда испытывает сильные эмоции."
  },
  {
    id: "elemental",
    title: "Элементарно",
    genres: ["animation"],
    moods: ["calm","anxious"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Огненная Эмбер и водяной Уэйд знакомятся в городе, жители которого состоят из разных стихий."
  },
  {
    id: "shrek",
    title: "Шрек",
    genres: ["animation","comedy"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Огр и говорящий осёл отправляются освобождать принцессу, чтобы вернуть Шреку его болото."
  },
  {
    id: "shrek-2",
    title: "Шрек 2",
    genres: ["animation","comedy"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Молодожёны приезжают в гости к родителям Фионы, и их встреча нарушает планы Феи-крёстной."
  },
  {
    id: "puss-last-wish",
    title: "Кот в сапогах 2: Последнее желание",
    genres: ["animation","adventure"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Кот узнаёт, что истратил восемь жизней, и отправляется за звездой, исполняющей желания."
  },
  {
    id: "kung-fu-panda",
    title: "Кунг-фу Панда",
    genres: ["animation","comedy"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Панда По неожиданно становится учеником мастеров кунг-фу и ищет собственный способ тренироваться."
  },
  {
    id: "kung-fu-panda-2",
    title: "Кунг-фу Панда 2",
    genres: ["animation","adventure"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "По и его друзья отправляются остановить павлина, в планах которого есть опасное оружие."
  },
  {
    id: "madagascar",
    title: "Мадагаскар",
    genres: ["animation","comedy"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Обитатели нью-йоркского зоопарка оказываются на острове и учатся обходиться без привычного комфорта."
  },
  {
    id: "megamind",
    title: "Мегамозг",
    genres: ["animation","scifi"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Победив заклятого соперника, суперзлодей обнаруживает, что остался без занятия."
  },
  {
    id: "the-croods",
    title: "Семейка Крудс",
    genres: ["animation","adventure"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "После разрушения пещеры доисторическая семья отправляется искать новый дом."
  },
  {
    id: "rise-guardians",
    title: "Хранители снов",
    genres: ["animation"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Джек Фрост присоединяется к сказочным хранителям, чтобы защитить детскую веру в чудеса."
  },
  {
    id: "big-hero",
    title: "Город героев",
    genres: ["animation","scifi"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Юный изобретатель и надувной робот собирают команду, чтобы выяснить, кто похитил разработку Хиро."
  },
  {
    id: "wreck-it-ralph",
    title: "Ральф",
    genres: ["animation","comedy"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Злодей старого игрового автомата отправляется в другие игры, чтобы добыть медаль героя."
  },
  {
    id: "tangled",
    title: "Рапунцель: Запутанная история",
    genres: ["animation","adventure"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Рапунцель выходит из башни и просит незваного гостя показать ей летящие фонари."
  },
  {
    id: "moana",
    title: "Моана",
    genres: ["animation","adventure"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Дочь вождя отправляется через океан, чтобы вернуть богине украденное сердце."
  },
  {
    id: "encanto",
    title: "Энканто",
    genres: ["animation"],
    moods: ["calm","anxious"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Мирабель пытается узнать, почему волшебный дом её семьи покрывается трещинами."
  },
  {
    id: "frozen",
    title: "Холодное сердце",
    genres: ["animation"],
    moods: ["tired","calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Анна ищет сестру, чья магия погрузила королевство в бесконечную зиму."
  },
  {
    id: "mulan",
    title: "Мулан",
    genres: ["animation","adventure"],
    moods: ["energetic","tired"],
    effects: ["energize","laugh"],
    pace: "fast",
    description: "Мулан отправляется в армию вместо отца, выдавая себя за новобранца."
  },
  {
    id: "lion-king",
    title: "Король Лев",
    genres: ["animation","adventure"],
    moods: ["tired","calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Львёнок Симба покидает дом и возвращается, когда узнаёт о судьбе своего королевства."
  },
  {
    id: "aladdin",
    title: "Аладдин",
    genres: ["animation","adventure"],
    moods: ["tired","calm"],
    effects: ["relax","laugh"],
    pace: "moderate",
    description: "Бедный юноша находит лампу с джинном и пытается удивить принцессу Жасмин."
  },
  {
    id: "lilo-stitch",
    title: "Лило и Стич",
    genres: ["animation","scifi"],
    moods: ["calm","anxious"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Девочка с Гавайев принимает за собаку беглого пришельца и приводит его домой."
  },
  {
    id: "klaus",
    title: "Клаус",
    genres: ["animation"],
    moods: ["tired","calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Почтальон в северном городке знакомится с мастером игрушек и придумывает, как выполнить план по письмам."
  },
  {
    id: "totoro",
    title: "Мой сосед Тоторо",
    genres: ["animation"],
    moods: ["tired","anxious","calm"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Две сестры переезжают в деревню и встречают лесных существ рядом с домом."
  },
  {
    id: "kiki",
    title: "Ведьмина служба доставки",
    genres: ["animation"],
    moods: ["tired","anxious","calm"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Юная ведьма выбирает приморский город и открывает службу доставки на метле."
  },
  {
    id: "spirited-away",
    title: "Унесённые призраками",
    genres: ["animation","adventure"],
    moods: ["calm","anxious"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Тихиро поступает на работу в купальню для духов, чтобы найти способ спасти родителей."
  },
  {
    id: "howl",
    title: "Ходячий замок",
    genres: ["animation","adventure"],
    moods: ["calm","anxious"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Девушку превращают в старушку, и она ищет помощи у волшебника в передвижном замке."
  },
  {
    id: "ponyo",
    title: "Рыбка Поньо на утёсе",
    genres: ["animation"],
    moods: ["tired","anxious","calm"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Мальчик спасает необычную рыбку, которая хочет стать человеком."
  },
  {
    id: "arrietty",
    title: "Ариэтти из страны лилипутов",
    genres: ["animation"],
    moods: ["tired","anxious","calm"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Крошечная девочка из семьи заёмщиков знакомится с мальчиком, живущим в большом доме."
  },
  {
    id: "your-name",
    title: "Твоё имя",
    genres: ["animation","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Двое подростков замечают, что время от времени просыпаются в телах друг друга."
  },
  {
    id: "weathering",
    title: "Дитя погоды",
    genres: ["animation","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Школьник знакомится с девушкой, которая умеет ненадолго останавливать дождь."
  },
  {
    id: "wolf-children",
    title: "Волчьи дети Амэ и Юки",
    genres: ["animation","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Молодая мать переезжает в деревню и растит детей, способных превращаться в волков."
  },
  {
    id: "song-sea",
    title: "Песнь моря",
    genres: ["animation"],
    moods: ["tired","anxious","calm"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Мальчик узнаёт, что его сестра связана с древней легендой о морских существах."
  },
  {
    id: "ernest-celestine",
    title: "Эрнест и Селестина",
    genres: ["animation"],
    moods: ["tired","anxious","calm"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Мышка и медведь становятся друзьями вопреки правилам двух сообществ."
  },
  {
    id: "good-will",
    title: "Умница Уилл Хантинг",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Уборщик с необычным математическим талантом знакомится с психологом и решает, чего хочет от жизни."
  },
  {
    id: "dead-poets",
    title: "Общество мёртвых поэтов",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Новый преподаватель литературы помогает ученикам закрытой школы почувствовать интерес к поэзии."
  },
  {
    id: "beautiful-mind",
    title: "Игры разума",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Математик Джон Нэш строит карьеру и учится жить с психическим заболеванием."
  },
  {
    id: "hidden-figures",
    title: "Скрытые фигуры",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Три сотрудницы НАСА работают над расчётами для американской космической программы."
  },
  {
    id: "theory-everything",
    title: "Вселенная Стивена Хокинга",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Будущий физик знакомится с Джейн, с которой проживает первые годы болезни и научной работы."
  },
  {
    id: "imitation-game",
    title: "Игра в имитацию",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Алан Тьюринг и его коллеги пытаются расшифровать немецкие сообщения."
  },
  {
    id: "social-network",
    title: "Социальная сеть",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Студенческий сайт превращается в крупную социальную сеть, а его основатели спорят об авторстве."
  },
  {
    id: "moneyball",
    title: "Человек, который изменил всё",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Менеджер бейсбольной команды пробует собрать состав с помощью статистики."
  },
  {
    id: "ford-ferrari",
    title: "Ford против Ferrari",
    genres: ["drama"],
    moods: ["energetic"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Конструктор и гонщик готовят автомобиль к суточной гонке в Ле-Мане."
  },
  {
    id: "rush",
    title: "Гонка",
    genres: ["drama"],
    moods: ["energetic"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Два соперника с разными характерами борются за чемпионство в «Формуле-1»."
  },
  {
    id: "rocky",
    title: "Рокки",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Боксёр из Филадельфии неожиданно получает шанс провести бой с чемпионом."
  },
  {
    id: "creed",
    title: "Крид: Наследие Рокки",
    genres: ["drama"],
    moods: ["energetic"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Сын известного боксёра просит Рокки помочь ему подготовиться к карьере на ринге."
  },
  {
    id: "coach-carter",
    title: "Тренер Картер",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Тренер школьной команды требует, чтобы спортсмены успевали и на уроках, и на площадке."
  },
  {
    id: "king-speech",
    title: "Король говорит!",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Будущий король Георг VI работает с логопедом, готовясь к публичным выступлениям."
  },
  {
    id: "maudie",
    title: "Моди",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Художница из Новой Шотландии находит свой стиль, рисуя в маленьком доме."
  },
  {
    id: "whiplash",
    title: "Одержимость",
    genres: ["drama"],
    moods: ["energetic"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Молодой барабанщик стремится играть в ансамбле под руководством требовательного преподавателя."
  },
  {
    id: "la-la-land",
    title: "Ла-Ла Ленд",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Актриса и джазовый музыкант влюбляются, пока оба пытаются построить карьеру в Лос-Анджелесе."
  },
  {
    id: "sing-street",
    title: "Синг Стрит",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Дублинский школьник собирает группу и зовёт понравившуюся девушку сниматься в клипе."
  },
  {
    id: "once",
    title: "Однажды",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Уличный музыкант и пианистка знакомятся в Дублине и записывают песни."
  },
  {
    id: "begin-again",
    title: "Хоть раз в жизни",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["inspire","reflect"],
    pace: "moderate",
    description: "Певица и продюсер решают записать альбом прямо на улицах Нью-Йорка."
  },
  {
    id: "little-women",
    title: "Маленькие женщины",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Четыре сестры взрослеют, а Джо пытается стать писательницей и сохранить независимость."
  },
  {
    id: "pride-prejudice",
    title: "Гордость и предубеждение",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Элизабет Беннет знакомится с мистером Дарси и постепенно пересматривает первое впечатление о нём."
  },
  {
    id: "before-sunrise",
    title: "Перед рассветом",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Случайные попутчики сходят с поезда в Вене и проводят ночь за прогулками и разговорами."
  },
  {
    id: "before-sunset",
    title: "Перед закатом",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Спустя годы Джесси и Селин снова встречаются и проводят несколько часов в Париже."
  },
  {
    id: "past-lives",
    title: "Прошлые жизни",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Друзья детства вновь встречаются в Нью-Йорке после многих лет разлуки."
  },
  {
    id: "perfect-days",
    title: "Идеальные дни",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Сотрудник городских служб в Токио заполняет спокойные будни музыкой, книгами и прогулками."
  },
  {
    id: "paterson",
    title: "Патерсон",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Водитель автобуса пишет стихи о повседневных деталях своего города."
  },
  {
    id: "the-straight-story",
    title: "Простая история",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Пожилой Элвин отправляется на газонокосилке к брату, с которым давно не разговаривал."
  },
  {
    id: "little-miss-sunshine",
    title: "Маленькая мисс Счастье",
    genres: ["drama","comedy"],
    moods: ["calm","tired"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Семья едет в Калифорнию, чтобы исполнить мечту девочки об участии в конкурсе."
  },
  {
    id: "the-holdovers",
    title: "Оставленные",
    genres: ["drama","comedy"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "На рождественские каникулы в школе остаются учитель, ученики и сотрудница столовой."
  },
  {
    id: "wonder",
    title: "Чудо",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["inspire","reflect"],
    pace: "moderate",
    description: "Огги, который до этого учился дома, впервые идёт в обычную школу."
  },
  {
    id: "secret-garden",
    title: "Таинственный сад",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Мэри находит заброшенный сад в усадьбе и вместе с новыми друзьями начинает приводить его в порядок."
  },
  {
    id: "hachi",
    title: "Хатико: Самый верный друг",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Профессор находит щенка у вокзала, и со временем пёс начинает встречать его после работы."
  },
  {
    id: "hector",
    title: "Путешествие Гектора в поисках счастья",
    genres: ["drama","comedy"],
    moods: ["calm","tired"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Психиатр отправляется путешествовать, чтобы понять, что люди называют счастьем."
  },
  {
    id: "forrest-gump",
    title: "Форрест Гамп",
    genres: ["drama","comedy"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Форрест рассказывает незнакомцам о своём детстве, службе и давней любви."
  },
  {
    id: "big-fish",
    title: "Крупная рыба",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Сын пытается понять отца, который всю жизнь рассказывал о себе невероятные истории."
  },
  {
    id: "cast-away",
    title: "Изгой",
    genres: ["drama","adventure"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "moderate",
    description: "После авиакатастрофы сотрудник службы доставки оказывается на необитаемом острове."
  },
  {
    id: "terminal",
    title: "Терминал",
    genres: ["drama","comedy"],
    moods: ["calm","tired"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Путешественник застревает в аэропорту и постепенно знакомится с теми, кто там работает."
  },
  {
    id: "green-book",
    title: "Зелёная книга",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Пианист и водитель отправляются на гастроли по американскому Югу."
  },
  {
    id: "untouchables",
    title: "1+1",
    genres: ["drama","comedy"],
    moods: ["calm","tired"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Обеспеченный парижанин нанимает помощника, с которым неожиданно находит общий язык."
  },
  {
    id: "billy-elliot",
    title: "Билли Эллиот",
    genres: ["drama"],
    moods: ["calm","tired"],
    effects: ["inspire","reflect"],
    pace: "moderate",
    description: "Мальчик из шахтёрского посёлка случайно попадает на урок балета и начинает заниматься танцами."
  },
  {
    id: "whale-rider",
    title: "Оседлавший кита",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Девочка из народа маори стремится доказать, что способна продолжить традицию своего рода."
  },
  {
    id: "moscow-tears",
    title: "Москва слезам не верит",
    genres: ["drama"],
    moods: ["calm"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Три подруги начинают самостоятельную жизнь в Москве и спустя годы сталкиваются с последствиями своих решений."
  },
  {
    id: "legend-17",
    title: "Легенда № 17",
    genres: ["drama"],
    moods: ["energetic"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Хоккеист Валерий Харламов проходит путь от тренировок до встречи с канадской сборной."
  },
  {
    id: "first-time",
    title: "Время первых",
    genres: ["drama","adventure"],
    moods: ["energetic"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Два советских космонавта готовятся к полёту, во время которого предстоит выйти в открытый космос."
  },
  {
    id: "salyut-7",
    title: "Салют-7",
    genres: ["drama","adventure"],
    moods: ["energetic"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Два космонавта пытаются восстановить связь с вышедшей из строя станцией."
  },
  {
    id: "et",
    title: "Инопланетянин",
    genres: ["scifi","drama"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Мальчик прячет в доме оставленного на Земле пришельца и помогает ему связаться с родными."
  },
  {
    id: "close-encounters",
    title: "Близкие контакты третьей степени",
    genres: ["scifi"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "После встречи с загадочными огнями электрик не может избавиться от образа незнакомой горы."
  },
  {
    id: "contact",
    title: "Контакт",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Радиоастроном улавливает сигнал из космоса и пытается понять, кто его отправил."
  },
  {
    id: "apollo-13",
    title: "Аполлон-13",
    genres: ["drama","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "После поломки на пути к Луне экипаж и специалисты на Земле ищут способ вернуть корабль домой."
  },
  {
    id: "gravity",
    title: "Гравитация",
    genres: ["scifi"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "После столкновения с обломками астронавтка пытается добраться до спасательной капсулы."
  },
  {
    id: "moon",
    title: "Луна 2112",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Сотрудник лунной станции на исходе контракта узнаёт неожиданную подробность о своей работе."
  },
  {
    id: "gattaca",
    title: "Гаттака",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Юноша хочет попасть в космическую программу, где людей отбирают по их генам."
  },
  {
    id: "her",
    title: "Она",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Одинокий писатель привязывается к операционной системе, умеющей поддерживать разговор."
  },
  {
    id: "bicentennial-man",
    title: "Двухсотлетний человек",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Домашний робот начинает создавать вещи и пытается добиться признания своей самостоятельности."
  },
  {
    id: "ai",
    title: "Искусственный разум",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Мальчик-робот покидает приёмную семью и пытается найти способ стать человеком."
  },
  {
    id: "ex-machina",
    title: "Из машины",
    genres: ["scifi"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Программист приезжает к создателю человекоподобного робота и оценивает, способен ли тот мыслить самостоятельно."
  },
  {
    id: "ready-player-one",
    title: "Первому игроку приготовиться",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Подросток ищет спрятанную подсказку в виртуальном мире, контроль над которым обещан победителю."
  },
  {
    id: "tron-legacy",
    title: "Трон: Наследие",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Сын пропавшего программиста попадает внутрь цифрового мира и встречает там отца."
  },
  {
    id: "matrix",
    title: "Матрица",
    genres: ["scifi"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Хакер знакомится с группой людей, которые считают окружающий мир симуляцией."
  },
  {
    id: "edge-of-tomorrow",
    title: "Грань будущего",
    genres: ["scifi"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Офицер вновь и вновь проживает один день и учится выживать с помощью опытной солдатки."
  },
  {
    id: "source-code",
    title: "Исходный код",
    genres: ["scifi","mystery"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Военный несколько раз переживает последние минуты пассажира поезда, чтобы найти причину катастрофы."
  },
  {
    id: "minority-report",
    title: "Особое мнение",
    genres: ["scifi","mystery"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Сотрудник полиции пытается понять, почему система предсказания преступлений назвала его будущим убийцей."
  },
  {
    id: "i-robot",
    title: "Я, робот",
    genres: ["scifi","mystery"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Детектив расследует гибель инженера и подозревает робота в нарушении правил."
  },
  {
    id: "real-steel",
    title: "Живая сталь",
    genres: ["scifi"],
    moods: ["energetic","calm"],
    effects: ["energize","inspire"],
    pace: "fast",
    description: "Бывший боксёр и его сын собирают робота для участия в боях."
  },
  {
    id: "ender-game",
    title: "Игра Эндера",
    genres: ["scifi"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Одарённый подросток проходит подготовку в орбитальной школе, где детей учат командовать флотом."
  },
  {
    id: "pacific-rim",
    title: "Тихоокеанский рубеж",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Пилоты огромных машин вместе защищают города от существ, выходящих из океана."
  },
  {
    id: "dune",
    title: "Дюна",
    genres: ["scifi"],
    moods: ["calm","energetic"],
    effects: ["reflect","energize"],
    pace: "moderate",
    description: "Пол Атрейдес переезжает с семьёй на пустынную планету, вокруг ресурсов которой назревает конфликт."
  },
  {
    id: "dune-two",
    title: "Дюна: Часть вторая",
    genres: ["scifi"],
    moods: ["calm","energetic"],
    effects: ["reflect","energize"],
    pace: "moderate",
    description: "Пол находит союзников среди жителей пустыни и сталкивается с ожиданиями, которые возлагают на него."
  },
  {
    id: "star-wars-iv",
    title: "Звёздные войны: Новая надежда",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Люк встречает дроидов с украденными чертежами и вместе с ними присоединяется к повстанцам."
  },
  {
    id: "star-wars-v",
    title: "Звёздные войны: Империя наносит ответный удар",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Люк ищет учителя-джедая, пока его друзья спасаются от имперского флота."
  },
  {
    id: "star-wars-vi",
    title: "Звёздные войны: Возвращение джедая",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Повстанцы пытаются остановить строительство новой боевой станции, а Люк снова встречает Вейдера."
  },
  {
    id: "rogue-one",
    title: "Изгой-один: Звёздные войны. Истории",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Группа добровольцев собирается добыть чертежи имперской боевой станции."
  },
  {
    id: "star-trek",
    title: "Звёздный путь",
    genres: ["scifi","adventure"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Кирк и Спок начинают службу на «Энтерпрайзе» и вынуждены действовать вместе."
  },
  {
    id: "guardians-galaxy",
    title: "Стражи Галактики",
    genres: ["scifi","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Искатель приключений и случайные знакомые попадают в конфликт из-за украденного артефакта."
  },
  {
    id: "galaxy-quest",
    title: "В поисках Галактики",
    genres: ["scifi","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Инопланетяне принимают актёров старого фантастического сериала за настоящий экипаж."
  },
  {
    id: "men-in-black",
    title: "Люди в чёрном",
    genres: ["scifi","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Полицейский присоединяется к секретной службе, которая следит за пришельцами на Земле."
  },
  {
    id: "ghostbusters",
    title: "Охотники за привидениями",
    genres: ["scifi","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Учёные открывают службу по отлову призраков и получают всё больше заказов в Нью-Йорке."
  },
  {
    id: "back-to-future-2",
    title: "Назад в будущее 2",
    genres: ["scifi","comedy"],
    moods: ["energetic","calm"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Марти отправляется в будущее и обнаруживает, что вмешательство изменило его настоящее."
  },
  {
    id: "back-to-future-3",
    title: "Назад в будущее 3",
    genres: ["scifi","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Марти отправляется на Дикий Запад, чтобы отыскать Дока и помочь ему вернуться."
  },
  {
    id: "about-time",
    title: "Бойфренд из будущего",
    genres: ["scifi","comedy"],
    moods: ["calm","tired"],
    effects: ["reflect","relax"],
    pace: "calm",
    description: "Тим узнаёт о способности возвращаться в прошлое и пробует изменить собственные отношения."
  },
  {
    id: "frequency",
    title: "Радиоволна",
    genres: ["scifi","mystery"],
    moods: ["calm","energetic"],
    effects: ["reflect","energize"],
    pace: "moderate",
    description: "Полицейский через старую радиостанцию устанавливает связь с отцом, живущим в другом времени."
  },
  {
    id: "the-man-earth",
    title: "Человек с Земли",
    genres: ["scifi"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "На прощальной встрече преподаватель заявляет коллегам, что живёт с доисторических времён."
  },
  {
    id: "solaris",
    title: "Солярис",
    genres: ["scifi","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Психолог прибывает на станцию у загадочной планеты и сталкивается с ожившими воспоминаниями."
  },
  {
    id: "kin-dza-dza",
    title: "Кин-дза-дза!",
    genres: ["scifi","comedy"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Двое прохожих с Земли попадают на пустынную планету и пытаются разобраться в местных обычаях."
  },
  {
    id: "lotr-fellowship",
    title: "Властелин колец: Братство Кольца",
    genres: ["adventure"],
    moods: ["calm","energetic"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Хоббит Фродо покидает Шир и отправляется уничтожить кольцо, за которым охотятся слуги Саурона."
  },
  {
    id: "lotr-towers",
    title: "Властелин колец: Две крепости",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Фродо и Сэм продолжают путь с Голлумом, пока их друзья помогают защитить Рохан."
  },
  {
    id: "lotr-king",
    title: "Властелин колец: Возвращение короля",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Пока союзники сражаются за Гондор, Фродо и Сэм приближаются к Роковой горе."
  },
  {
    id: "hobbit",
    title: "Хоббит: Нежданное путешествие",
    genres: ["adventure"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Бильбо присоединяется к отряду гномов, которые хотят вернуть свой дом под Одинокой горой."
  },
  {
    id: "harry-potter-1",
    title: "Гарри Поттер и философский камень",
    genres: ["adventure"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Мальчик поступает в школу волшебства и вместе с друзьями пытается раскрыть секрет охраняемого камня."
  },
  {
    id: "harry-potter-2",
    title: "Гарри Поттер и Тайная комната",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "На втором году обучения Гарри слышит странный голос и расследует нападения в школе."
  },
  {
    id: "harry-potter-3",
    title: "Гарри Поттер и узник Азкабана",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Гарри узнаёт о побеге заключённого, который связан с прошлым его семьи."
  },
  {
    id: "fantastic-beasts",
    title: "Фантастические твари и где они обитают",
    genres: ["adventure"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Волшебник Ньют Саламандер пытается поймать существ, сбежавших из чемодана в Нью-Йорке."
  },
  {
    id: "narnia",
    title: "Хроники Нарнии: Лев, колдунья и волшебный шкаф",
    genres: ["adventure"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Четверо детей находят проход в страну, где Белая колдунья установила вечную зиму."
  },
  {
    id: "stardust",
    title: "Звёздная пыль",
    genres: ["adventure","comedy"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Юноша отправляется за упавшей звездой и обнаруживает, что за ней охотятся ещё несколько человек."
  },
  {
    id: "princess-bride",
    title: "Принцесса-невеста",
    genres: ["adventure","comedy"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Бывший батрак пытается спасти девушку, которую собираются выдать замуж за принца."
  },
  {
    id: "pirates-1",
    title: "Пираты Карибского моря: Проклятие Чёрной жемчужины",
    genres: ["adventure","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Кузнец и капитан Джек Воробей отправляются за похищенной девушкой и находят команду под проклятием."
  },
  {
    id: "pirates-2",
    title: "Пираты Карибского моря: Сундук мертвеца",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Джек пытается скрыться от Дэйви Джонса, пока Уилл ищет способ помочь Элизабет."
  },
  {
    id: "mummy",
    title: "Мумия",
    genres: ["adventure"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Экспедиция будит древнего жреца в заброшенном городе и пытается снять проклятие."
  },
  {
    id: "indiana-last-crusade",
    title: "Индиана Джонс и последний крестовый поход",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Индиана разыскивает пропавшего отца и продолжает его поиски Святого Грааля."
  },
  {
    id: "jumanji",
    title: "Джуманджи",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Дети находят настольную игру, которая выпускает в их город животных и ловушки из джунглей."
  },
  {
    id: "jumanji-jungle",
    title: "Джуманджи: Зов джунглей",
    genres: ["adventure","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Четверо подростков попадают внутрь видеоигры и осваивают возможности своих персонажей."
  },
  {
    id: "national-treasure",
    title: "Сокровище нации",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Искатель сокровищ уверен, что на обороте Декларации независимости скрыта подсказка."
  },
  {
    id: "journey-center",
    title: "Путешествие к центру Земли",
    genres: ["adventure"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Учёный и его спутники обнаруживают под землёй скрытый мир и ищут дорогу обратно."
  },
  {
    id: "secret-life-pets",
    title: "Тайная жизнь домашних животных",
    genres: ["adventure","animation","comedy"],
    moods: ["energetic","tired"],
    effects: ["laugh","energize"],
    pace: "fast",
    description: "Два домашних пса оказываются на улицах Нью-Йорка, пока хозяева ничего не подозревают."
  },
  {
    id: "free-willy",
    title: "Освободите Вилли",
    genres: ["adventure","drama"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Мальчик дружит с косаткой в парке и ищет способ вернуть её в океан."
  },
  {
    id: "dolphin-tale",
    title: "История дельфина",
    genres: ["adventure","drama"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Мальчик и сотрудники морского центра помогают раненому дельфину привыкнуть к протезу."
  },
  {
    id: "life-pi",
    title: "Жизнь Пи",
    genres: ["adventure","drama"],
    moods: ["calm","energetic"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "После кораблекрушения подросток оказывается в шлюпке вместе с бенгальским тигром."
  },
  {
    id: "master-commander",
    title: "Хозяин морей: На краю Земли",
    genres: ["adventure"],
    moods: ["calm","energetic"],
    effects: ["reflect","inspire"],
    pace: "moderate",
    description: "Капитан британского корабля преследует более сильного соперника вдоль берегов Южной Америки."
  },
  {
    id: "around-world",
    title: "Вокруг света за 80 дней",
    genres: ["adventure","comedy"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Филеас Фогг заключает пари о кругосветном путешествии и пытается вернуться домой за восемьдесят дней."
  },
  {
    id: "secret-kells",
    title: "Тайна Келлс",
    genres: ["adventure","animation"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Мальчик из ирландского аббатства помогает закончить рукопись и знакомится с хранительницей леса."
  },
  {
    id: "treasure-planet",
    title: "Планета сокровищ",
    genres: ["adventure","animation"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Джим получает карту и отправляется на космическом корабле искать легендарное сокровище."
  },
  {
    id: "atlantis",
    title: "Атлантида: Затерянный мир",
    genres: ["adventure","animation"],
    moods: ["energetic"],
    effects: ["energize"],
    pace: "fast",
    description: "Лингвист присоединяется к экспедиции и находит город, который считал легендой."
  },
  {
    id: "peter-pan",
    title: "Питер Пэн",
    genres: ["adventure","animation"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Венди и её братья летят в Нетландию и встречают капитана Крюка."
  },
  {
    id: "hook",
    title: "Капитан Крюк",
    genres: ["adventure"],
    moods: ["calm","tired"],
    effects: ["energize","relax"],
    pace: "moderate",
    description: "Повзрослевший Питер Пэн возвращается в Нетландию, чтобы спасти своих детей."
  },
  {
    id: "oz",
    title: "Волшебник страны Оз",
    genres: ["adventure"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "Вихрь переносит Дороти в незнакомую страну, где она ищет дорогу домой вместе с новыми друзьями."
  },
  {
    id: "mary-poppins",
    title: "Мэри Поппинс",
    genres: ["adventure","comedy"],
    moods: ["tired","calm","anxious"],
    effects: ["relax","inspire"],
    pace: "calm",
    description: "В семью Бэнксов приходит няня, которая показывает детям волшебную сторону повседневной жизни."
  },
  {
    id: "glass-onion",
    title: "Достать ножи: Стеклянная луковица",
    genres: ["mystery","comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Миллиардер приглашает друзей на остров для игры в детектив, и среди гостей оказывается Бенуа Блан."
  },
  {
    id: "murder-orient",
    title: "Убийство в Восточном экспрессе",
    genres: ["mystery"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "После гибели пассажира в остановившемся поезде Пуаро расспрашивает попутчиков."
  },
  {
    id: "death-nile",
    title: "Смерть на Ниле",
    genres: ["mystery"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Гибель молодой наследницы нарушает речной круиз, на котором оказался Эркюль Пуаро."
  },
  {
    id: "haunting-venice",
    title: "Призраки в Венеции",
    genres: ["mystery"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Отошедший от дел Пуаро приходит на спиритический сеанс и вынужден расследовать убийство."
  },
  {
    id: "sherlock-holmes",
    title: "Шерлок Холмс",
    genres: ["mystery","adventure"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Холмс и Ватсон ищут разгадку слухов о возвращении человека, которого считали умершим."
  },
  {
    id: "sherlock-shadows",
    title: "Шерлок Холмс: Игра теней",
    genres: ["mystery","adventure"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Холмс ищет связь между преступлениями в разных странах и действиями профессора Мориарти."
  },
  {
    id: "hound",
    title: "Собака Баскервилей",
    genres: ["mystery"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Холмс и Ватсон расследуют смерти, связанные с семейной легендой о призрачном псе."
  },
  {
    id: "charade",
    title: "Шарада",
    genres: ["mystery"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Вдова пытается понять, кто преследует её в Париже и что её муж спрятал от бывших сообщников."
  },
  {
    id: "to-catch-thief",
    title: "Поймать вора",
    genres: ["mystery"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Бывший вор пытается выяснить, кто копирует его почерк на Лазурном Берегу."
  },
  {
    id: "rear-window",
    title: "Окно во двор",
    genres: ["mystery"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Фотограф со сломанной ногой наблюдает за соседями и начинает подозревать одного из них в убийстве."
  },
  {
    id: "vertigo",
    title: "Головокружение",
    genres: ["mystery"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Бывший полицейский следит за женщиной по просьбе знакомого и становится одержим её образом."
  },
  {
    id: "north-northwest",
    title: "К северу через северо-запад",
    genres: ["mystery","adventure"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Рекламиста принимают за тайного агента, и ему приходится искать способ доказать ошибку."
  },
  {
    id: "clue",
    title: "Улика",
    genres: ["mystery","comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Гостей приглашают в особняк, где каждому присваивают псевдоним и вскоре находят тело."
  },
  {
    id: "murder-by-death",
    title: "Ужин с убийством",
    genres: ["mystery","comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "Несколько известных сыщиков приезжают в особняк, где хозяин обещает им преступление для расследования."
  },
  {
    id: "game-night",
    title: "Ночные игры",
    genres: ["mystery","comedy"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Друзья принимают настоящее похищение за часть игры и пытаются разгадать её правила."
  },
  {
    id: "nice-guys",
    title: "Славные парни",
    genres: ["mystery","comedy"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Два частных детектива вынуждены объединиться, чтобы найти пропавшую девушку в Лос-Анджелесе."
  },
  {
    id: "kiss-kiss",
    title: "Поцелуй навылет",
    genres: ["mystery","comedy"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Мелкий вор попадает на кинопробы и оказывается рядом с частным детективом в ходе расследования."
  },
  {
    id: "enola-holmes",
    title: "Энола Холмс",
    genres: ["mystery","adventure"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Младшая сестра Шерлока ищет исчезнувшую мать и пытается избавиться от опеки братьев."
  },
  {
    id: "enola-holmes-2",
    title: "Энола Холмс 2",
    genres: ["mystery","adventure"],
    moods: ["energetic"],
    effects: ["energize","reflect"],
    pace: "fast",
    description: "Начинающая сыщица берётся за исчезновение работницы спичечной фабрики."
  },
  {
    id: "see-how-they-run",
    title: "Смотрите, как они бегут",
    genres: ["mystery","comedy"],
    moods: ["tired","calm"],
    effects: ["laugh","reflect"],
    pace: "moderate",
    description: "В Лондоне убит режиссёр, который собирался экранизировать популярную пьесу. Инспектор и констебль ищут виновного."
  },
  {
    id: "gossip",
    title: "Сплетня",
    genres: ["mystery"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Студенты запускают выдуманный слух для учебного проекта и вынуждены разбираться с последствиями."
  },
  {
    id: "memento",
    title: "Помни",
    genres: ["mystery","drama"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Мужчина с нарушением памяти сверяет записки и фотографии, чтобы восстановить ход расследования."
  },
  {
    id: "prestige",
    title: "Престиж",
    genres: ["mystery","drama"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Два иллюзиониста пытаются узнать секреты трюков друг друга, и их соперничество выходит из-под контроля."
  },
  {
    id: "sleuth",
    title: "Игра навылет",
    genres: ["mystery","drama"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Автор детективов приглашает в загородный дом любовника своей жены и предлагает ему необычный план."
  },
  {
    id: "witness",
    title: "Свидетель обвинения",
    genres: ["mystery","drama"],
    moods: ["calm"],
    effects: ["reflect"],
    pace: "calm",
    description: "Адвокат защищает обвиняемого в убийстве, пока показания его жены меняют ход процесса."
  },
  {
    id: "la-confidential",
    title: "Секреты Лос-Анджелеса",
    genres: ["mystery","drama"],
    moods: ["calm","energetic"],
    effects: ["reflect"],
    pace: "moderate",
    description: "Несколько полицейских расследуют перестрелку и обнаруживают связи между делом, прессой и коллегами."
  },
  {
    id: "wild-robot",
    title: "Дикий робот",
    genres: ["animation", "adventure", "scifi"],
    moods: ["calm", "anxious"],
    effects: ["reflect", "inspire"],
    pace: "moderate",
    description: "Робот Роз оказывается на острове и учится жить среди животных, заботясь об осиротевшем гусёнке."
  },
  {
    id: "inside-out-2",
    title: "Головоломка 2",
    genres: ["animation", "comedy"],
    moods: ["calm", "anxious"],
    effects: ["laugh", "reflect"],
    pace: "moderate",
    description: "Райли взрослеет, и её привычным эмоциям приходится делиться управлением с Тревожностью и другими новичками."
  },
  {
    id: "zootopia-2",
    title: "Зверополис 2",
    genres: ["animation", "mystery", "comedy"],
    moods: ["energetic", "tired"],
    effects: ["laugh", "energize"],
    pace: "fast",
    description: "Загадочная змея приводит Джуди и Ника в незнакомые районы города, где им приходится работать под прикрытием."
  },
  {
    id: "moana-2",
    title: "Моана 2",
    genres: ["animation", "adventure"],
    moods: ["energetic", "calm"],
    effects: ["energize", "inspire"],
    pace: "fast",
    description: "Моана собирает команду, чтобы найти потерянный остров и восстановить связь между океанскими народами."
  },
  {
    id: "elio",
    title: "Элио",
    genres: ["animation", "scifi", "adventure"],
    moods: ["energetic", "anxious"],
    effects: ["laugh", "inspire"],
    pace: "fast",
    description: "Юного любителя космоса принимают за представителя Земли, и ему приходится искать друзей среди инопланетян."
  },
  {
    id: "wish",
    title: "Заветное желание",
    genres: ["animation", "adventure"],
    moods: ["calm", "tired"],
    effects: ["relax", "inspire"],
    pace: "moderate",
    description: "Аша узнаёт, как король распоряжается желаниями горожан, и вместе с упавшей звездой пытается это изменить."
  },
  {
    id: "strange-world",
    title: "Странный мир",
    genres: ["animation", "adventure", "scifi"],
    moods: ["energetic"],
    effects: ["energize", "reflect"],
    pace: "fast",
    description: "Три поколения исследователей спускаются в подземный мир и по-разному представляют, чем должна закончиться экспедиция."
  },
  {
    id: "lightyear",
    title: "Базз Лайтер",
    genres: ["scifi", "animation", "adventure"],
    moods: ["energetic"],
    effects: ["energize", "inspire"],
    pace: "fast",
    description: "Космический рейнджер пытается вернуть свой экипаж домой и выясняет, что даже лучший пилот нуждается в команде."
  },
  {
    id: "paddington-peru",
    title: "Приключения Паддингтона 3",
    genres: ["adventure", "comedy"],
    moods: ["calm", "tired"],
    effects: ["relax", "laugh"],
    pace: "moderate",
    description: "Паддингтон и семья Браунов едут в Перу навестить тётю Люси, но вместо встречи их ждут поиски в джунглях."
  },
  {
    id: "the-fall-guy",
    title: "Каскадёры",
    genres: ["adventure", "comedy", "mystery"],
    moods: ["energetic", "tired"],
    effects: ["energize", "laugh"],
    pace: "fast",
    description: "Каскадёр возвращается на съёмочную площадку и пытается разыскать пропавшую звезду фильма."
  },
  {
    id: "fantastic-mr-fox",
    title: "Бесподобный мистер Фокс",
    genres: ["animation", "comedy", "adventure"],
    moods: ["calm", "energetic"],
    effects: ["laugh", "energize"],
    pace: "moderate",
    description: "Мистер Фокс снова принимается воровать у фермеров, и соседям приходится вместе искать выход из неприятностей."
  },
  {
    id: "marcel-the-shell",
    title: "Марсель, ракушка в ботинках",
    genres: ["animation", "drama", "comedy"],
    moods: ["calm", "anxious"],
    effects: ["relax", "reflect"],
    pace: "calm",
    description: "Маленький Марсель знакомится с документалистом и с его помощью отправляется на поиски своей семьи."
  },
  {
    id: "green-elephant",
    title: "Зелёный слоник",
    genres: ["drama"],
    moods: [],
    effects: [],
    pace: "calm",
    catalogOnly: true,
    description: "Андеграундный фильм Светланы Басковой 1999 года. Для взрослой аудитории."
  }
];
