// Открывается и по прямой ссылке с диска. Сеть и авторизация не нужны.
const params = new URLSearchParams(location.search)
const form = params.get("form") === "iqTestFormB" ? "B" : "A"
const vr = getVrContext(params)
const range = count => Array.from({ length: count }, (_, i) => String(i + 1))
const tests = {
  "engineering-thinking": {
    title: "Инженерное мышление", layout: "mechanics", duration: 1500, allowSkip: true,
    questions: choiceData.engineering,
    instructions: [
      "Представь, как движутся детали на рисунке. Выбери один из трёх ответов.",
      "На 70 заданий есть 25 минут. Нажми на рисунок, чтобы рассмотреть его поближе.",
    ],
  },
  "intellectual-potential": {
    title: "Интеллектуальный потенциал", layout: "logic", duration: 720, allowSkip: true,
    questions: choiceData["logic" + form].map(image => ({
      text: "Какая фигура подходит на место пропуска?", options: range(6), image,
    })),
    instructions: [
      "Найди закономерность в ряду фигур. Выбери номер фигуры, которая продолжает ряд.",
      "На 29 заданий есть 12 минут. К пропущенным заданиям можно вернуться по счётчику.",
    ],
  },
  "personality-type": {
    title: "Тип личности", layout: "pair", allowSkip: true,
    questions: choiceData.personality,
    instructions: [
      "В каждой паре выбери профессию, которую тебе интереснее попробовать.",
      "Представь обычный день на этой работе. Какими делами тебе хотелось бы заниматься?",
    ],
  },
  "professional-preferences": {
    title: "Профессиональные предпочтения", layout: "triple",
    questions: choiceData.preferences,
    instructions: [
      "Прочитай начало фразы и выбери одно из трёх продолжений.",
      "Если подходят сразу несколько, выбери то, что тебе ближе всего.",
    ],
  },
  "interests-map": {
    title: "Карта интересов", layout: "rating",
    questions: choiceData.interests.map(text => ({text, options: choiceData.interestScale})),
    instructions: [
      "Оцени, насколько тебе нравится каждое занятие.",
      "Если ещё не пробовал, подумай, хочется ли тебе узнать об этом больше.",
    ],
  },
  "career-anchors": {
    title: "Якоря карьеры", layout: "range",
    questions: choiceData.anchors.map(text => ({text, options: range(10)})),
    instructions: [
      "Представь свою будущую работу. Насколько каждое утверждение похоже на то, чего ты хочешь?",
      "Выбери число от 1 до 10. Чем больше число, тем точнее утверждение описывает тебя.",
    ],
  },
  vr: {
    title: vr.title, layout: "rating", vr: true,
    questions: choiceData.vr.map(({ text, options }) => ({
      text: text.replaceAll("{profession}", "«" + vr.title + "»"), options,
    })),
    instructions: [
      "Оцени своё отношение к профессии. Выбирай по одному ответу на каждый вопрос.",
      "Читай подписи к шкале. Значения от 1 до 5 меняются от вопроса к вопросу.",
    ],
  },
}

const key = params.get("test")
const test = Object.hasOwn(tests, key) ? tests[key] : tests["engineering-thinking"]
const byId = id => document.getElementById(id)
const session = document.querySelector(".session")
const sheet = document.querySelector(".sheet")
const logic = test.layout === "logic"
const mechanics = test.layout === "mechanics"
const numeric = logic || test.layout === "range"
document.body.dataset.layout = test.layout
document.title = test.title + " · ПрофиВектор"
byId("test-title").textContent = test.title
byId("guide-first").textContent = test.instructions[0]
byId("guide-second").textContent = test.instructions[1]
byId("endpoints").hidden = test.layout !== "range"

if (test.vr || logic) {
  byId("edition").hidden = false
  byId("edition").textContent = test.vr ? vr.stageName + " · Часть 1" : "Форма " + form
}
if (test.vr) {
  document.body.classList.add("vr-interest")
  document.querySelectorAll('a[href="index.html"]').forEach(link => link.href = "index.html#vr")
}

if (test.duration) {
  const clock = document.querySelector(".elapsed")
  clock.title = "Оставшееся время"
  clock.querySelector(".sr").textContent = "Осталось времени"
  byId("diagram").hidden = false
}
const options = byId("choices")
test.questions[0].options.forEach((text, index) => {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "btn answer"
  const label = document.createElement("span")
  label.className = "answer-text"
  label.textContent = text
  button.append(label)
  const shortcut = String((index + 1) % 10)
  button.setAttribute("aria-keyshortcuts", shortcut)
  if (!numeric) {
    const number = document.createElement("kbd")
    number.setAttribute("aria-hidden", "true")
    number.textContent = shortcut
    button.append(number)
  }
  if (test.layout === "range" && (index === 0 || index === 9)) {
    button.setAttribute("aria-label", index === 0 ? "1 — совсем не про меня" : "10 — точно про меня")
  }
  options.append(button)
})

// Высоту измеряем после смены текста, изменения окна и загрузки шрифта.
function fitTask() {
  const space = session.clientHeight - 2 * parseFloat(getComputedStyle(session).paddingTop)
  const hint = document.querySelector(".hint")
  for (const mode of ["normal", "compact", "dense", "small"]) {
    session.dataset.fit = mode
    const stacked = hint.offsetHeight && hint.offsetLeft === sheet.offsetLeft
    const height = stacked
      ? sheet.offsetHeight + hint.offsetHeight + parseFloat(getComputedStyle(session).rowGap)
      : Math.max(sheet.offsetHeight, hint.offsetHeight)
    if (height <= space + 1) break
  }
}

function showDrawing(id) {
  const path = mechanics ? "engineering-thinking/image" + id + ".jpg"
    : "intellectual-potential/form" + (form === "B" ? 2 : 1) + "/" + id + ".png"
  const src = "../src/assets/images/tests/" + path
  const alt = (mechanics ? "Схема механизма" : "Ряд фигур и шесть вариантов") + ", задание " + id
  byId("diagram").setAttribute("aria-label", alt + ". Увеличить")
  byId("detail").alt = alt
  for (const name of logic ? ["drawing", "figures", "detail", "detail-figures"] : ["drawing", "detail"]) {
    byId(name).src = src
  }
}

startQuestionnaire(test.questions, {
  allowSkip: test.allowSkip,
  duration: test.duration,
  nextPart: test.vr ? vr.knowledgeUrl : null,
  onStep(item) {
    if (item.image) showDrawing(item.image)
    fitTask()
  },
  onFinish: fitTask,
})
new ResizeObserver(fitTask).observe(session)
document.fonts.ready.then(fitTask)
byId("drawing").addEventListener("load", fitTask)
