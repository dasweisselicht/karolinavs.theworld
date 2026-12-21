/* What each level contains on every language page. Edit this file to add or move modules. */
window.KVW_LEVELS = {
  de: {
    default: "b1",
    intro: {
      a1: "Первые шаги: числа, годы и самые нужные глаголы.",
      a2: "Кестнер в упрощённом пересказе: короткие части, слова, вопросы и первый пересказ.",
      b1: "Оригинальный текст Эриха Кестнера (стр. 5–21): каждое слово с переводом и грамматикой, тест из 40 вопросов и пересказ по частям.",
      b2: "", c1: ""
    },
    levels: {
      a1: [
        { type: "numbers", id: "de-numbers", lang: "de", title: "Числа 1–100 и годы" },
        { type: "grammar", id: "de-grammar", lang: "de", title: "haben · sein · wollen и главные правила" }
      ],
      a2: [
        { type: "course", id: "de-kaestner-a2", course: "kaestner", level: "a2", text: "kaestner-a2", kicker: "Чтение · упрощённый текст", title: "Emil fährt nach Berlin", author: "по Эриху Кестнеру · Lernfassung", desc: "Четыре коротких части. Сначала прочитайте краткое содержание по-русски, затем текст — каждое слово объясняется при наведении.", minutes: "30–45 мин", tabs: ["text", "vocab", "quiz", "retell"], source: "Учебный пересказ по страницам 5–21, предоставленным Каролиной." },
        { type: "deck", id: "de-deck", lang: "de", kicker: "Слова из рассказа", title: "Карточки и викторина", modes: ["cards", "quiz", "match"], words: () => window.LESSONS.german }
      ],
      b1: [
        { type: "course", id: "de-kaestner-b1", course: "kaestner", level: "b1", text: "kaestner", kicker: "Читательская мастерская", title: "Emil hilft Köpfe waschen", author: "Erich Kästner · Emil und die Detektive", desc: "Три части оригинального текста. Наведите курсор на любое слово — появится перевод, начальная форма и грамматика (падеж, время, лицо). К каждой части — тест и пересказ.", minutes: "45–60 мин", tabs: ["text", "quiz", "retell"], source: "Дословная транскрипция присланных страниц 5–21; переносы строк приведены к обычному тексту." },
        { type: "reading", id: "de-kaestner-bio", text: "kaestner-bio", kicker: "Об авторе", title: "Erich Kästner · Biografie", desc: "Короткий текст о Кестнере — тоже с пословными подсказками.", translation: "Эрих Кестнер (1899–1974), пожалуй, один из самых известных немецких писателей. Его знают прежде всего как автора романов «для детей от девяноста лет и старше», и это жаль. В первую очередь он моралист и сатирик. Особенно это заметно в его стихах: часто в очень резкой, но не лишённой юмора форме он разоблачает всё, что является несправедливостью." }
      ],
      b2: [], c1: []
    }
  },
  en: {
    default: "b2",
    intro: {
      a1: "Стартовые слова, числа и базовые глаголы have · be · want.",
      a2: "«The Veldt» простым языком: шесть коротких глав, вопросы и первый пересказ. Плюс мини-история «A Map Made of Words».",
      b1: "«The Veldt» в адаптации B1: больше деталей и диалогов, тест, «верно / неверно» и пересказ со связками.",
      b2: "Оригинальный рассказ Рэя Брэдбери, разбитый на 6 глав по 45–60 минут. Каждое слово переводится при наведении; к каждой главе — слова, тест, «верно / неверно», пропуски и пересказ.",
      c1: "Читаем как переводчик: анализ глав, пересказ с интерпретацией и переводческая мастерская по рабочей тетради «Слон в комнате»."
    },
    levels: {
      a1: [
        { type: "deck", id: "en-deck", lang: "en", kicker: "Набор 01", title: "Слова для чтения", modes: ["cards", "quiz"], words: () => window.LESSONS.english },
        { type: "numbers", id: "en-numbers", lang: "en", title: "Numbers 1–100 and years" },
        { type: "grammar", id: "en-grammar", lang: "en", title: "have · be · want и главные правила" }
      ],
      a2: [
        { type: "course", id: "en-veldt-a2", course: "veldt", level: "a2", text: "veldt-a2", kicker: "Graded reader · A2", title: "The Veldt — easy version", author: "по рассказу Рэя Брэдбери", desc: "Короткие главы на простом английском. Каждое слово объясняется при наведении.", minutes: "30–45 мин", tabs: ["text", "quiz", "retell"], source: "Учебная адаптация проекта Karolina vs. The World по рассказу Ray Bradbury «The Veldt»." },
        { type: "reading", id: "en-map", text: "en-map", kicker: "Мини-история", title: "A Map Made of Words", desc: "Авторский учебный текст проекта.", translation: "На карте внутри старой книги не было стран — только слова. Каждое вело её куда-то в новое место: на залитую дождём улицу, на кухню, полную историй, к голосу, который, как ей казалось, она знала. К последней странице мир стал больше, и она почувствовала себя в нём дома." }
      ],
      b1: [
        { type: "course", id: "en-veldt-b1", course: "veldt", level: "b1", text: "veldt-b1", kicker: "Graded reader · B1", title: "The Veldt — retold", author: "по рассказу Рэя Брэдбери", desc: "Подробный пересказ рассказа по главам: тест, «верно / неверно» и пересказ со связками.", minutes: "45 мин", tabs: ["text", "quiz", "tf", "retell"], source: "Учебная адаптация проекта Karolina vs. The World по рассказу Ray Bradbury «The Veldt»." }
      ],
      b2: [
        { type: "course", id: "en-veldt-b2", course: "veldt", level: "b2", text: "veldt", kicker: "Original text · B2", title: "The Veldt", author: "Ray Bradbury · 1950", desc: "Полный оригинальный текст в шести главах. Работайте по порядку: текст → слова → тест → верно / неверно → пропуски → пересказ.", minutes: "45–60 мин", tabs: ["text", "vocab", "quiz", "tf", "gaps", "retell"], source: "Ray Bradbury, «The Veldt» (The Saturday Evening Post, 1950; The Illustrated Man, 1951). Текст по присланному файлу." }
      ],
      c1: [
        { type: "course", id: "en-veldt-c1", course: "veldt", level: "c1", text: "veldt", kicker: "Close reading · C1", title: "The Veldt — анализ", author: "Ray Bradbury · 1950", desc: "Оригинальный текст по главам с вопросами на интерпретацию и пересказом-анализом.", minutes: "60 мин", tabs: ["text", "vocab", "analysis", "retell"], source: "Ray Bradbury, «The Veldt» (1950). Текст по присланному файлу." },
        { type: "workshop", id: "en-workshop", title: "Переводческая мастерская: The Veldt" }
      ]
    }
  },
  ka: {
    default: "a1",
    intro: {
      a1: "Первые слова, числа и формы глаголов «иметь», «быть», «хотеть».",
      a2: "", b1: "", b2: "", c1: ""
    },
    levels: {
      a1: [
        { type: "deck", id: "ka-deck", lang: "ka", kicker: "Набор 01", title: "Числа и повседневные слова", modes: ["cards", "match", "quiz"], words: () => window.LESSONS.georgian },
        { type: "reading", id: "ka-start", text: "ka-start", kicker: "Первые фразы", title: "გამარჯობა! მადლობა.", desc: "Наведите курсор на слово, чтобы увидеть перевод и грамматику.", translation: "Привет! Спасибо. Одну воду, пожалуйста." },
        { type: "numbers", id: "ka-numbers", lang: "ka", title: "რიცხვები · числа 1–100 и годы" },
        { type: "grammar", id: "ka-grammar", lang: "ka", title: "ქონა · ყოფნა · მინდა и главные правила" }
      ],
      a2: [], b1: [], b2: [], c1: []
    }
  }
};
