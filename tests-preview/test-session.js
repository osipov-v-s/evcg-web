// Ответ — индекс варианта или набор значений с признаком готовности.
function startQuestionnaire(questions, {
  allowSkip = false,
  duration = 0,
  onGroup,
  renderAnswers = onGroup,
  nextPart,
  onStep,
  onFinish,
} = {}) {
  const count = questions.length
  const positionLabel = document.getElementById("position")
  const progress = document.getElementById("progress")
  const elapsed = document.getElementById("elapsed")
  const question = document.getElementById("question")
  const back = document.getElementById("back")
  const next = document.getElementById("next")
  const missed = document.getElementById("missed")
  const buttons = Array.from(document.querySelectorAll("#choices .answer"))
  const finish = document.getElementById("finish")
  const exitDialog = document.getElementById("exit")
  const answers = new Map()
  const skipped = new Set()
  let current = 0
  let returnTo = null
  const done = document.getElementById("done")
  const doneText = done.textContent
  let startedAt
  let timer

  // В небольшом окне показываем тот же текст по кнопке под ответами.
  const instructions = Array.from(document.querySelectorAll(".hint-copy p"), paragraph => {
    const copy = paragraph.cloneNode(true)
    copy.removeAttribute("id")
    return copy
  })
  const guide = document.getElementById("guide")
  guide.querySelector(".modal-head").after(...instructions)
  // При повороте экрана подсказка может снова появиться рядом с заданием.
  new ResizeObserver(([entry]) => {
    if (entry.contentRect.width && guide.matches(":popover-open")) guide.hidePopover()
  }).observe(document.querySelector(".hint"))

  progress.setAttribute("aria-valuemax", count)
  // В длинных опросниках деления стали бы уже пикселя на телефоне.
  const continuous = count > 100
  const parts = continuous ? [] : questions.map(() => document.createElement("span"))
  progress.classList.toggle("continuous", continuous)
  progress.append(...parts)

  function updateTime() {
    const passed = Math.floor((Date.now() - startedAt) / 1000)
    const seconds = duration ? Math.max(0, duration - passed) : passed
    elapsed.textContent = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0")
    return duration > 0 && seconds === 0
  }

  // Учитываем время в фоновой вкладке и проверяем срок до приёма ответа.
  function expired() {
    if (current === count) return true
    if (!duration || !updateTime()) return false
    document.querySelectorAll(":popover-open").forEach(panel => panel.hidePopover())
    if (exitDialog.open) exitDialog.close()
    current = count
    done.textContent = "Время вышло"
    showStep()
    return true
  }

  function tick() {
    if (duration) expired()
    else updateTime()
  }
  if (duration) document.addEventListener("visibilitychange", expired)

  function showStep(moveFocus = true) {
    const complete = current === count
    const number = complete ? answers.size : current + 1
    const label = onGroup ? (complete ? "Групп" : "Группа") : (complete ? "Ответов" : "Вопрос")
    positionLabel.textContent = label + " " + number + " из " + count
    progress.setAttribute("aria-valuemin", complete ? 0 : 1)
    progress.setAttribute("aria-valuenow", number)
    progress.setAttribute("aria-label", complete ? label : onGroup ? "Текущая группа" : "Текущий вопрос")
    progress.setAttribute("aria-valuetext", positionLabel.textContent)
    if (continuous) progress.style.setProperty("--progress", (number / count * 100) + "%")
    parts.forEach((part, index) => {
      if (index === current) part.className = "current"
      else if (skipped.has(index)) part.className = "skipped"
      else {
        const answered = renderAnswers ? answers.get(index)?.ready : next ? answers.has(index) : index < current
        part.className = answered ? "past" : ""
      }
    })

    for (const id of ["prompt", "choices", "actions"]) document.getElementById(id).hidden = complete
    finish.hidden = !complete
    if (allowSkip) {
      const remaining = skipped.size - Number(skipped.has(current))
      missed.hidden = complete || returnTo !== null || !remaining
      missed.textContent = "Пропущено " + remaining
      missed.setAttribute("aria-label", "Перейти к пропущенному вопросу. " + missed.textContent)
    }
    if (complete) {
      clearInterval(timer)
      updateTime()
      onFinish?.()
      done.focus({ preventScroll: true })
      return
    }

    const item = questions[current]
    if (!onGroup) question.textContent = item.text
    question.setAttribute("aria-label", positionLabel.textContent + ". " + question.textContent)
    back.disabled = current === 0 && returnTo === null
    buttons.forEach((button, index) => {
      if (item.options) button.querySelector(".answer-text").textContent = item.options[index]
      const selected = answers.get(current) === index
      button.classList.toggle("soft", answers.has(current) && !selected)
      button.setAttribute("aria-pressed", selected)
    })
    if (next) {
      const last = current === count - 1
      const final = last && !nextPart
      next.hidden = !renderAnswers && !allowSkip && !last
      next.querySelector("span").textContent = final ? "Завершить" : last ? "К части 2" :
        renderAnswers || answers.has(current) ? "Дальше" : "Пропустить"
      next.querySelector("use").setAttribute("href", final ? "#i-double-check" : "#i-arrow-right")
      next.classList.toggle("soft", !last && !renderAnswers)
      if (nextPart) next.disabled = !answers.has(current)
    }
    if (renderAnswers) {
      // Черновик виден при возврате, но заполняет деление только при готовности.
      renderAnswers(item, answers.get(current)?.values, (values, ready) => {
        if (values.some(Boolean)) answers.set(current, { values, ready })
        else answers.delete(current)
        next.disabled = !ready
      })
    }
    onStep?.(item, current)
    if (moveFocus) question.focus({ preventScroll: true })
  }

  // После разбора пропуска возвращаемся туда, откуда открыли вопрос.
  function advance() {
    current = returnTo ?? current + 1
    returnTo = null
    showStep()
  }

  function choose(index) {
    if (expired()) return
    answers.set(current, index)
    skipped.delete(current)
    // В SingleChoiceQuestion последний выбор можно изменить до нажатия «Завершить».
    if (next && current === count - 1) showStep(false)
    else advance()
  }

  function restart(moveFocus) {
    answers.clear()
    skipped.clear()
    current = 0
    returnTo = null
    startedAt = Date.now()
    updateTime()
    done.textContent = doneText
    timer = setInterval(tick, 1000)
    showStep(moveFocus)
  }

  let lastClick = -Infinity
  buttons.forEach((button, index) => {
    button.addEventListener("click", event => {
      if (event.detail > 1 && event.timeStamp - lastClick < 250) return
      lastClick = event.timeStamp
      choose(index)
    })
  })
  back.addEventListener("click", () => {
    if (expired()) return
    if (returnTo !== null) {
      advance()
      return
    }
    if (current > 0) {
      current--
      showStep()
    }
  })
  next?.addEventListener("click", event => {
    if (expired() || next.hidden || next.disabled || (event.detail > 1 && (renderAnswers || current === count - 1))) return
    if (nextPart && current === count - 1) {
      location.assign(nextPart())
      return
    }
    if (!answers.has(current)) skipped.add(current)
    advance()
  })
  if (allowSkip) {
    missed.addEventListener("click", () => {
      if (expired()) return
      const target = [...skipped].find(index => index !== current)
      if (target === undefined) return
      returnTo = current
      current = target
      showStep()
    })
  }
  document.getElementById("again").addEventListener("click", () => restart(true))

  document.addEventListener("keydown", event => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
    if (!finish.hidden || exitDialog.open || document.querySelector(":popover-open")) return
    if (event.target !== document.body && !event.target.closest(".sheet, .theme")) return
    const option = Array.from(document.querySelectorAll("#choices [aria-keyshortcuts]"))
      .find(control => control.getAttribute("aria-keyshortcuts") === event.key)
    if (!option) return
    event.preventDefault()
    option.click()
  })

  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]")
    if (event.defaultPrevented || !link || link.closest("dialog") || !answers.size || !finish.hidden) return
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    document.getElementById("destination").href = link.href
    exitDialog.showModal()
  })

  restart(false)
}
