// Примеры из макета каталога. Здесь нет ответов ученика или расчёта новой попытки.
const reports = {
  "temperament": {
    test: "Темперамент",
    duration: "7 мин 42 с",
    summary: "По ответам тебе близок этот тип темперамента. В новой группе тебе обычно легко начать разговор, а при смене планов — быстро перестроиться.",
    chart: "Круг Айзенка",
    help: [
      "Точка на круге показывает твой результат. По горизонтали отложена экстраверсия, по вертикали — нейротизм. Обе шкалы идут от 0 до 24 и пересекаются на отметке 12.",
      "Здесь 18 баллов по экстраверсии и 7 по нейротизму. Точка попадает в правую нижнюю четверть круга. Это сочетание соответствует сангвиническому темпераменту.",
      "Третья шкала помогает проверить, можно ли толковать результат. Если на ней больше 4 баллов, тест не определяет тип."
    ],
    scores: [
      ["Экстраверсия", 18, "Тебе часто нравится проводить время в компании и знакомиться с людьми.", 24],
      ["Нейротизм", 7, "Судя по ответам, после неприятностей ты обычно быстро успокаиваешься.", 24],
      ["Искренность", 2, "Результат можно интерпретировать. На этой шкале важен порог в 4 балла.", 9]
    ]
  },
  "group-roles": {
    test: "Групповые роли",
    duration: "8 мин 24 с",
    title: "Мыслитель",
    summary: "В команде тебе нравится придумывать необычные решения. Например, для школьной выставки ты можешь предложить квест вместо экскурсии.",
    chart: "Роли в команде",
    more: "Показать все 8 ролей",
    help: [
      "В семи группах ты распределяешь по 10 баллов между разными действиями. Всего получается 70 баллов.",
      "Чем длиннее полоса, тем больше баллов получили действия этой роли. Здесь у Мыслителя 16 баллов, а у Координатора 12. Значит, тебе близко и придумывать идеи, и организовывать работу.",
      "В одном проекте можно совмещать несколько ролей. Например, придумать квест, а потом помочь команде поделить задания."
    ],
    scores: [
      ["Мыслитель", 16, "Предлагает новые идеи и находит неожиданные решения."],
      ["Координатор", 12, "Помогает договориться о цели и распределить задачи."],
      ["Исполнитель", 9, "Превращает идею в план и выполняет его по шагам."],
      ["Коллективист", 8, "Замечает, кому нужна поддержка, и помогает уладить споры."],
      ["Разведчик", 8, "Ищет полезные материалы и людей, которые могут помочь."],
      ["Оценщик", 7, "Сравнивает варианты и замечает, где могут возникнуть трудности."],
      ["Доводчик", 6, "Проверяет детали и исправляет ошибки перед сдачей проекта."],
      ["Формирователь", 4, "Помогает команде сдвинуться с места, когда работа застопорилась."]
    ]
  },
  "engineering-thinking": {
    test: "Инженерное мышление",
    duration: "19 мин",
    title: "49 из 70 баллов",
    summary: "Верно решено 70% заданий. В них нужно было представить движение деталей по рисунку. Например, определить, куда повернётся соседняя шестерня.",
    chart: "Итоги прохождения",
    help: [
      "За каждую верно решённую задачу начисляется один балл. За ошибку или пропуск баллы не снимаются.",
      "Итог показывает, сколько задач удалось решить в этой попытке. По нему одному нельзя судить о будущих успехах в инженерии."
    ],
    scores: [
      ["Верные ответы", 49, "Ещё 21 задание осталось без верного ответа.", 70]
    ]
  },
  "professional-orientation": {
    test: "Профориентация",
    duration: "9 мин 16 с",
    title: "Человек — техника",
    summary: "Тебя чаще привлекали занятия с механизмами и приборами. Например, разобраться, почему у велосипеда проскакивает цепь, и настроить переключатель скоростей.",
    chart: "Направления по Климову",
    more: "Показать все 5 направлений",
    help: [
      "В каждой из 20 пар ты выбираешь одно занятие. Оно приносит один балл своему направлению. За пропуск балл не начисляется.",
      "Чем длиннее полоса, тем чаще ты выбираешь такие занятия. Здесь на первом месте техника, а на втором — работа со знаками и числами.",
      "Направления могут сочетаться. Например, при сборке робота нужно читать схему и соединять детали."
    ],
    scores: [
      ["Человек — техника", 7, "Собирать устройства, настраивать приборы и искать причины поломок."],
      ["Человек — знаковая система", 5, "Работать с числами, чертежами, текстами и программным кодом."],
      ["Человек — человек", 4, "Объяснять, договариваться и помогать другим."],
      ["Человек — художественный образ", 3, "Придумывать образы для плакатов, спектаклей или иллюстраций."],
      ["Человек — природа", 1, "Наблюдать за растениями, животными и изменениями в природе."]
    ]
  },
  "intellectual-potential": {
    test: "Интеллектуальный потенциал",
    duration: "10 мин 38 с",
    summary: "В этом тесте ты искал закономерности в рядах фигур. Например, чтобы заполнить пустую клетку, нужно было заметить, как меняется форма или поворачивается рисунок.",
    chart: "История попыток",
    more: "Показать все 4 попытки",
    help: [
      "В тесте 29 заданий. Число верных ответов переводят в баллы по специальной таблице. Поэтому итоговый балл может быть больше 29.",
      "Сверху показана последняя попытка. Самая длинная полоса соответствует твоему лучшему результату, а средний балл учитывает все попытки.",
      "На результат могут влиять усталость и внимание. Одна попытка не показывает, насколько легко тебе будут даваться другие задачи."
    ],
    scores: [
      ["21 декабря 2026", 112],
      ["14 декабря 2026", 106],
      ["7 декабря 2026", 110],
      ["30 ноября 2026", 104]
    ]
  },
  "personality-type": {
    test: "Тип личности",
    duration: "11 мин 08 с",
    title: "Исследовательский тип",
    summary: "Тебе интересны задачи, где нужно найти причину и проверить догадку. Например, выяснить, почему одинаковые растения у окна и в глубине класса растут по-разному.",
    chart: "Типы по Холланду",
    more: "Показать все 6 типов",
    help: [
      "В каждой из 42 пар ты выбираешь более интересную профессию. Её тип получает один балл. Пропущенные пары баллов не дают.",
      "Сочетание типов помогает понять, какая работа тебе ближе. В этом примере рядом с исследовательским типом стоит реалистический. Их объединяет интерес к тому, как устроены вещи.",
      "Тест описывает твои предпочтения в работе. Он не определяет характер целиком и не ограничивает выбор профессии."
    ],
    scores: [
      ["Исследовательский", 12, "Наблюдать, задавать вопросы и проверять гипотезы в опытах."],
      ["Реалистический", 9, "Работать с инструментами и видеть осязаемый результат."],
      ["Артистический", 8, "Придумывать сюжеты, создавать образы и искать свой стиль."],
      ["Социальный", 6, "Учить других, слушать и поддерживать."],
      ["Предприимчивый", 4, "Увлекать людей идеей, вести переговоры и организовывать команду."],
      ["Конвенциональный", 3, "Наводить порядок в документах и точно следовать правилам."]
    ]
  },
  "interests-map": {
    signed: true,
    test: "Карта интересов",
    duration: "17 мин 36 с",
    title: "Робототехника и ИТ",
    summary: "Тебя увлекают задачи на стыке техники и программирования. Например, собрать робота и научить его объезжать препятствия.",
    chart: "Интерес к направлениям",
    more: "Показать все 25 направлений",
    help: [
      "Каждый ответ даёт от −2 до +2 баллов. Для каждого направления баллы складываются отдельно.",
      "Справа от нуля — занятия, которые тебе сейчас скорее нравятся. Слева — те, которые привлекают меньше. Ноль может получиться, когда ответы разные или ты пока не знаешь, интересно ли тебе это.",
      "Баллы показывают, что тебе интересно сейчас. О том, насколько хорошо у тебя получится конкретное дело, лучше судить по опыту."
    ],
    scores: [
      ["Робототехника и машиностроение", 12, "Собирать механизмы и разбираться, как они работают."],
      ["ИТ-сектор", 10, "Писать программы, создавать игры и приложения."],
      ["Космос", 8, "Изучать движение планет и устройство спутников."],
      ["Авиация", 7], ["Новые материалы и нанотехнологии", 6],
      ["Медиа и развлечения", 5], ["Наземный транспорт", 5],
      ["Энергогенерация и накопление энергии", 4], ["Строительство", 4],
      ["Культура и искусство", 3], ["Энергосети и управление", 3],
      ["Биотехнологии", 2], ["Безопасность", 2], ["Образование", 1],
      ["Медицина", 1], ["Водный транспорт", 0], ["Финансовый сектор", 0],
      ["Туризм и гостеприимство", -1], ["Социальная сфера", -1],
      ["Металлургия", -2], ["Добыча и переработка полезных ископаемых", -2],
      ["Сельское хозяйство", -3], ["Индустрия детских товаров и сервисов", -4],
      ["Лёгкая промышленность", -5], ["Военные специальности", -6]
    ]
  },
  "professional-preferences": {
    test: "Профессиональные предпочтения",
    duration: "8 мин 54 с",
    title: "Практическая работа",
    summary: "Судя по ответам, тебе нравится делать что-то своими руками. В школьном проекте тебя может увлечь сборка модели моста и проверка того, какой вес она выдержит.",
    chart: "Виды деятельности",
    more: "Показать все 6 видов деятельности",
    help: [
      "В тесте 24 фразы. Выбранное продолжение приносит один балл соответствующему виду деятельности.",
      "По каждому виду можно набрать до 12 баллов. Например, 8 из 12 означает, что восемь раз ты выбрал вариант, связанный с практической работой.",
      "Сравни виды деятельности между собой. Близкие результаты могут подсказать, какие занятия тебе интересно совмещать."
    ],
    scores: [
      ["Практическая работа", 8, "Мастерить, собирать и испытывать модели.", 12],
      ["Исследовательская работа", 7, "Проводить эксперименты и объяснять результаты.", 12],
      ["Работа с людьми", 4, "Обучать, консультировать и помогать другим.", 12],
      ["Творчество и искусство", 2, "Рисовать, сочинять и выступать на сцене.", 12],
      ["Планирование и экономика", 2, "Составлять бюджет, вести учёт и сравнивать расходы.", 12],
      ["Работа в экстремальных условиях", 1, "Действовать в сложной обстановке и быстро принимать решения.", 12]
    ]
  },
  "career-anchors": {
    test: "Якоря карьеры",
    duration: "4 мин 32 с",
    title: "Самостоятельность",
    summary: "Тебе важно самому выбирать способ работы. Например, когда у команды есть общая цель и срок, тебе удобно самостоятельно решить, с чего начать свою часть проекта.",
    chart: "Что важно в работе",
    more: "Показать все 9 якорей",
    help: [
      "Якорь карьеры — это то, что тебе особенно важно сохранить при выборе работы. Например, свободу решений или возможность стать мастером своего дела.",
      "Ты оценивал 41 утверждение по шкале от 1 до 10. Для каждого якоря показано среднее по связанным с ним утверждениям.",
      "Несколько якорей могут быть одинаково важны. Со временем твои приоритеты могут измениться."
    ],
    scores: [
      ["Автономия", 9.2, "Самостоятельно выбирать, как организовать работу.", 10],
      ["Профессиональная компетентность", 8.6, "Углублять знания и становиться мастером своего дела.", 10],
      ["Вызов", 8, "Браться за сложные задачи и проверять свои силы.", 10],
      ["Интеграция стилей жизни", 7.6, "Оставлять время для семьи, друзей и увлечений.", 10],
      ["Служение", 7, "Приносить пользу другим и решать важные для общества задачи.", 10],
      ["Предпринимательство", 6.4, "Запускать свои проекты и развивать собственное дело.", 10],
      ["Стабильность работы", 6, "Знать, чего ожидать от работы в ближайшие годы.", 10],
      ["Менеджмент", 5.2, "Координировать работу команды и отвечать за общий результат.", 10],
      ["Стабильность места жительства", 4, "Жить в привычном месте без переездов ради работы.", 10]
    ]
  }
}

const byId = id => document.getElementById(id)
const rows = byId("scores")
const more = byId("more")
const picker = byId("choose-test")
const shortList = 3
const plural = new Intl.PluralRules("ru")
const units = { one: "балл", few: "балла", many: "баллов" }
let report

function formatPoints(value) {
  return value + " " + units[plural.select(value)]
}

function renderScores() {
  const { signed = false } = report
  const scale = Math.max(...report.scores.map(([, value]) => Math.abs(value)))
  rows.classList.toggle("signed", signed)
  rows.replaceChildren()
  for (const [label, value, note, maximum] of report.scores) {
    const row = byId("score").content.firstElementChild.cloneNode(true)
    row.querySelector("strong").textContent = label
    const score = row.querySelector("b")
    if (maximum) score.textContent = value.toLocaleString("ru-RU") + " из " + maximum
    else if (signed) score.textContent = (value > 0 ? "+" : value < 0 ? "−" : "") + Math.abs(value)
    else score.textContent = formatPoints(value)
    row.style.setProperty("--size", Math.abs(value) / (maximum ?? scale) * (signed ? 50 : 100) + "%")
    row.classList.toggle("negative", value < 0)
    if (note) row.querySelector("p").textContent = note
    else row.querySelector("p").remove()
    rows.append(row)
  }
  more.hidden = report.scores.length <= shortList
  if (!more.hidden) showAll(false)
}

function showAll(expanded) {
  Array.from(rows.children).forEach((row, i) => row.hidden = !expanded && i >= shortList)
  more.setAttribute("aria-expanded", String(expanded))
  more.textContent = expanded ? "Свернуть" : report.more
}

function renderTemperament() {
  const [ext, neu, sincerity] = report.scores.map(([, value]) => value)
  if (sincerity > 4) {
    byId("eysenck").hidden = true
    byId("title").textContent = "Тип не определён"
    byId("summary").textContent = "На шкале искренности больше 4 баллов. По этим ответам сложно определить темперамент."
    return
  }

  // Как в EysenckCircle и scoring.ts. Центр — (12, 12), ось Y в SVG направлена вниз.
  const x = 180 + (ext - 12) * 12
  const y = 180 - (neu - 12) * 12
  const right = ext >= 12
  const upper = neu >= 12
  const type = upper ? (right ? "Холерик" : "Меланхолик") : (right ? "Сангвиник" : "Флегматик")
  byId("title").textContent = type
  byId("circle-description").textContent = "Экстраверсия " + ext + ", нейротизм " + neu + ". Тип темперамента — " + type + "."
  for (const label of document.querySelectorAll("#eysenck .types text")) {
    label.classList.toggle("selected", label.textContent === type)
  }
  byId("sector").setAttribute("transform", "rotate(" + (right ? (upper ? -90 : 0) : (upper ? 180 : 90)) + " 180 180)")
  byId("projections").setAttribute("d", "M180 " + y + "H" + x + "V180")
  byId("point").setAttribute("cx", x)
  byId("point").setAttribute("cy", y)
  byId("ext-value").textContent = ext
  byId("ext-value").setAttribute("x", x)
  byId("ext-value").setAttribute("y", upper ? 201 : 169)
  byId("neu-value").textContent = neu
  byId("neu-value").setAttribute("x", right ? 162 : 198)
  byId("neu-value").setAttribute("y", y + 5)
}

function selectSection(vr, key) {
  const list = byId(vr ? "vr-list" : "psych-list")
  const activeTab = byId(vr ? "vr-tab" : "psych-tab")
  byId("psych-list").hidden = vr
  byId("vr-list").hidden = !vr
  byId("comparison").hidden = !vr
  document.querySelector(".chart-body").hidden = vr
  for (const tab of document.querySelectorAll(".report-tabs a")) {
    if (tab === activeTab) {
      tab.setAttribute("aria-current", "page")
      tab.href = "#" + key
    } else tab.removeAttribute("aria-current")
  }
  const choices = list.querySelectorAll("a")
  picker.replaceChildren()
  for (const link of choices) {
    const id = link.hash.slice(1)
    const option = new Option(vr ? vrResults[id].name : reports[id].test, id)
    if (vr) option.setAttribute("aria-label", option.text + ". " + link.querySelector(".vr-stages").title + ". " + link.querySelector("time").textContent)
    picker.add(option)
    if (id === key) {
      link.setAttribute("aria-current", "true")
      byId("current-test").replaceChildren(link.querySelector(":scope > span").cloneNode(true))
    } else link.removeAttribute("aria-current")
  }
  picker.value = key
}

function showReport() {
  if (byId("delete-dialog").open) byId("delete-dialog").close("cancel")
  const requested = location.hash.slice(1)
  const vr = requested === "vr" || requested.startsWith("vr-")
  const key = vr ? (Object.hasOwn(vrResults, requested) ? requested : Object.keys(vrResults)[0] ?? "vr")
                 : (Object.hasOwn(reports, requested) ? requested : "temperament")
  selectSection(vr, key)
  const emptyVr = key === "vr"
  document.querySelector(".report").hidden = emptyVr
  document.querySelector(".picker").hidden = emptyVr
  byId("vr-empty").hidden = !emptyVr
  if (emptyVr) {
    document.title = "Результаты VR-тестов · ПрофиВектор"
    return
  }
  report = vr ? renderVr(vrResults[key]) : reports[key]
  byId("elapsed").hidden = !report.duration
  byId("duration").textContent = report.duration ?? ""
  for (const field of ["test", "summary", "chart"]) {
    byId(field).textContent = report[field]
  }
  byId("eysenck").hidden = key !== "temperament"
  const average = byId("average")
  average.hidden = key !== "intellectual-potential"
  if (key === "temperament") renderTemperament()
  else if (key === "intellectual-potential") {
    const points = report.scores.map(([, value]) => value)
    const mean = Math.round(points.reduce((sum, value) => sum + value, 0) / points.length)
    byId("title").textContent = formatPoints(points[0])
    average.textContent = "В среднем за все попытки — " + formatPoints(mean)
  }
  else byId("title").textContent = report.title
  document.title = (vr ? report.title : report.test) + " · Результаты тестов · ПрофиВектор"
  byId("explanation").replaceChildren(...report.help.map(text => {
    const p = document.createElement("p")
    p.textContent = text
    return p
  }))
  if (vr) more.hidden = true
  else renderScores()
}

if (new URLSearchParams(location.search).has("empty")) {
  byId("dashboard").hidden = true
  byId("empty").hidden = false
} else {
  createVrList()
  setupVrDeletion()
  picker.onchange = () => { location.hash = picker.value }
  more.onclick = () => {
    const expand = more.getAttribute("aria-expanded") !== "true"
    showAll(expand)
    const target = expand ? rows.children[shortList] : byId("chart")
    target.scrollIntoView({ block: "nearest" })
  }
  window.addEventListener("hashchange", () => {
    showReport()
    if (document.querySelector(".report").getBoundingClientRect().top < document.querySelector("header").offsetHeight) {
      window.scrollTo(0, 0)
    }
  })
  showReport()
}
