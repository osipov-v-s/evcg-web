// Примеры из макета каталога. Здесь нет ответов ученика или расчёта новой попытки.
const reports = {
  "temperament": {
    test: "Темперамент",
    cover: "../tests-preview/assets/temperament-image.webp",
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
    cover: "../tests-preview/assets/group-roles-image.webp",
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
    cover: "../tests-preview/assets/engineer-thinking-image.webp",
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
  "intellectual-potential": {
    test: "Интеллектуальный потенциал",
    cover: "../tests-preview/assets/common-tests-ph-image.webp",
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
  "interests-map": {
    cover: "../tests-preview/assets/common-tests-ph-image.webp",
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
  }
}

const byId = id => document.getElementById(id)
const rows = byId("scores")
const more = byId("more")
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
    if (maximum) score.textContent = value + " из " + maximum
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
  more.querySelector("span").textContent = expanded ? "Свернуть" : report.more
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

function showReport() {
  const requested = location.hash.slice(1)
  const key = Object.hasOwn(reports, requested) ? requested : "temperament"
  report = reports[key]
  for (const link of document.querySelectorAll(".choices a")) {
    if (link.hash === "#" + key) link.setAttribute("aria-current", "true")
    else link.removeAttribute("aria-current")
  }
  byId("cover").src = report.cover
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
  document.title = report.test + " · Результаты тестов · ПрофиВектор"
  byId("explanation").replaceChildren(...report.help.map(text => {
    const p = document.createElement("p")
    p.textContent = text
    return p
  }))
  renderScores()
}

if (new URLSearchParams(location.search).has("empty")) {
  byId("dashboard").hidden = true
  byId("empty").hidden = false
} else {
  more.onclick = () => {
    const expand = more.getAttribute("aria-expanded") !== "true"
    showAll(expand)
    const target = expand ? rows.children[shortList] : byId("chart")
    target.scrollIntoView({ block: "nearest" })
  }
  window.addEventListener("hashchange", showReport)
  showReport()
}
