// Демонстрационные пары «мотивация + знания». Время в шапке суммирует обе части каждого пройденного этапа.
const vrResults = {
  "vr-rescuer": {
    name: "Горноспасатель",
    date: "2026-12-25",
    before: { knowledge: 6, interest: 4, seconds: 174, answers: [1, 3, 4, 3, 1, 2] },
    after:  { knowledge: 10, interest: 7, seconds: 158, answers: [0, 3, 4, 3, 2, 3] },
    summary: "После занятия профессия заинтересовала тебя сильнее. Теперь ты рассматриваешь возможность пойти учиться на горноспасателя."
  },
  "vr-engineer": {
    name: "Горный инженер",
    date: "2026-12-24",
    before: { knowledge: 7, interest: 5, seconds: 166, answers: [1, 3, 3, 3, 2, 3] },
    summary: "Первый опрос пройден. После занятия в VR-очках ответь на вопросы ещё раз. Здесь появится сравнение двух этапов."
  },
  "vr-master": {
    name: "Горный мастер",
    date: "2026-12-23",
    before: { knowledge: 8, interest: 6, seconds: 160, answers: [1, 3, 4, 3, 2, 3] },
    after:  { knowledge: 11, interest: 6, seconds: 142, answers: [1, 3, 4, 3, 2, 3] },
    summary: "Интерес к профессии остался на том же уровне. В обоих опросах тебе хотелось побывать на экскурсии. После занятия ты дал больше верных ответов."
  },
  "vr-driver": {
    name: "Водитель карьерного самосвала",
    date: "2026-12-21",
    before: { knowledge: 5, interest: 7, seconds: 183, answers: [0, 3, 3, 4, 3, 2] },
    after:  { knowledge: 9, interest: 4, seconds: 167, answers: [1, 3, 3, 3, 2, 2] },
    summary: "После VR работа водителя стала привлекать тебя меньше, хотя ты дал больше верных ответов. Узнать, что тебе не подходит, тоже полезно."
  },
  "vr-explosives": {
    name: "Специалист буровзрывных работ",
    date: "2026-12-18",
    before: { knowledge: 8, interest: 3, seconds: 157, answers: [2, 3, 3, 3, 2, 2] },
    after:  { knowledge: 8, interest: 5, seconds: 149, answers: [1, 3, 3, 4, 2, 2] },
    summary: "После занятия тебе сильнее захотелось сходить на экскурсию. В заданиях на знания результат остался прежним."
  }
}

// Индексы в answers соответствуют порядку вариантов в tests-preview/choice-data.js.
// Балл интереса берём отдельно, у вопросов разные веса и направление шкалы.
const attitudeItems = [
  ["Насколько интересна профессия?", ["Очень интересная", "Интересная", "Нейтральная", "Скучная", "Очень скучная"]],
  ["Насколько она престижна?", ["Совсем непрестижная", "Немного престижная", "Умеренно престижная", "Довольно престижная", "Очень престижная"]],
  ["Насколько она полезна обществу?", ["Совсем не полезна", "Мало пользы", "Умеренная польза", "Значительная польза", "Крайне полезна"]],
  ["Хочется ли сходить на экскурсию?", ["Совсем не хочу", "Не особо хочу", "Нейтрально", "Хочу", "Очень хочу"]],
  ["Интересна ли такая работа на каникулах?", ["Точно нет", "Скорее нет", "Пока не знаю", "Скорее да", "Точно да"]],
  ["Рассматриваешь ли учёбу по этому направлению?", ["Точно нет", "Скорее нет", "Пока не знаю", "Скорее да", "Точно да"]]
]

function createVrList() {
  const list = byId("vr-list")
  list.replaceChildren()
  const dateFormat = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", timeZone: "UTC" })
  for (const [key, item] of Object.entries(vrResults)) {
    const link = byId("profession").content.firstElementChild.cloneNode(true)
    link.href = "#" + key
    const stages = link.querySelector(".vr-stages")
    stages.children[0].classList.toggle("passed", Boolean(item.before))
    stages.children[1].classList.toggle("passed", Boolean(item.after))
    stages.title = item.after ? "Пройдены опросы до и после VR" : "Пройден только опрос до VR"
    stages.setAttribute("aria-label", stages.title)
    link.querySelector(".vr-name").prepend(item.name)
    const date = link.querySelector("time")
    date.dateTime = item.date
    date.textContent = dateFormat.format(new Date(item.date)) + " " + item.date.slice(0, 4)
    list.append(link)
  }
}

// Макет хранит изменения только в памяти открытой страницы.
function setupVrDeletion() {
  const dialog = byId("delete-dialog")
  const status = byId("delete-status")
  let pendingKey
  let statusTimer

  byId("delete-vr").onclick = () => {
    pendingKey = picker.value
    const item = vrResults[pendingKey]
    if (!item) return
    const scope = item.after ? "за оба этапа" : "за этап до VR"
    byId("delete-scope").textContent = "По профессии «" + item.name + "» будут удалены баллы и ответы " + scope + "."
    dialog.returnValue = ""
    dialog.showModal()
  }
  dialog.onclose = () => {
    if (dialog.returnValue !== "delete" || pendingKey !== picker.value) return
    const item = vrResults[pendingKey]
    const keys = Object.keys(vrResults)
    const index = keys.indexOf(pendingKey)
    const next = keys[index + 1] ?? keys[index - 1] ?? "vr"
    delete vrResults[pendingKey]
    createVrList()
    history.replaceState(null, "", "#" + next)
    showReport()
    const focusTarget = next === "vr" ? byId("vr-empty").querySelector("h2") : byId("title")
    focusTarget.tabIndex = -1
    focusTarget.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    clearTimeout(statusTimer)
    status.textContent = "Результаты удалены · " + item.name
    statusTimer = setTimeout(() => { status.textContent = "" }, 3200)
  }
  byId("restore-vr").onclick = () => location.reload()
}

function renderVr(item) {
  const { before, after } = item
  const seconds = before.seconds + (after?.seconds ?? 0)
  const metrics = byId("metrics")
  const changes = byId("changes-list")
  metrics.replaceChildren()
  changes.replaceChildren()
  byId("vr-changes").hidden = !after
  for (const [field, label] of [["interest", "Интерес к профессии"], ["knowledge", "Знания"]]) {
    const row = metrics.insertRow()
    const heading = document.createElement("th")
    heading.scope = "row"
    heading.textContent = label
    row.append(heading)
    for (const stage of [before, after]) {
      const cell = row.insertCell()
      if (!stage) {
        cell.textContent = "Нет данных"
        cell.className = "pending"
      } else if (field === "knowledge") {
        cell.textContent = stage.knowledge + " из 12"
      } else {
        cell.textContent = formatPoints(stage.interest)
      }
    }
    if (after) {
      const change = after[field] - before[field]
      const entry = document.createElement("div")
      const name = document.createElement("dt")
      name.textContent = label
      const diff = document.createElement("dd")
      diff.classList.toggle("increase", change > 0)
      diff.textContent = change ? (change > 0 ? "+" : "−") + formatPoints(Math.abs(change)) : "Без изменений"
      entry.append(name, diff)
      changes.append(entry)
    }
  }

  byId("attitude").open = false
  const answers = byId("answers")
  answers.replaceChildren()
  attitudeItems.forEach(([question, options], i) => {
    const line = document.createElement("div")
    const title = document.createElement("strong")
    title.textContent = question
    line.append(title)
    for (const stage of after ? [before, after] : [before]) {
      const value = document.createElement("div")
      value.setAttribute("role", "group")
      value.setAttribute("aria-labelledby", stage === before ? "before-vr" : "after-vr")
      value.textContent = options[stage.answers[i]]
      line.append(value)
    }
    answers.append(line)
  })
  byId("next-stage").hidden = Boolean(after)
  return {
    test: "VR-тест",
    title: item.name,
    summary: item.summary,
    duration: Math.floor(seconds / 60) + " мин " + String(seconds % 60).padStart(2, "0") + " с",
    chart: after ? "До и после VR" : "Результат до VR",
    help: [
      "Интерес складывается из ответов на шесть вопросов об отношении к профессии. Здесь нет правильных и неправильных ответов. Сравнить интерес к одной и той же профессии можно после второго опроса.",
      "В шести заданиях на знания нужно выбрать по два ответа. Каждая верная отметка даёт один балл. Всего можно набрать 12 баллов.",
      "В шапке указано общее время пройденных опросов по этой профессии. Само занятие в VR-очках в него не входит."
    ]
  }
}
