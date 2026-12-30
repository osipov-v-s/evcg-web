// Примеряем всё задание вместе с навигацией, сначала уплотняя отступы.
function startGridQuestionnaire(questions, options) {
  const session = document.querySelector(".session")
  const sheet = document.querySelector(".sheet")
  const choices = document.getElementById("choices")

  function fitGrid() {
    const space = session.getBoundingClientRect().height - 2 * parseFloat(getComputedStyle(session).paddingTop)
    sheet.style.removeProperty("--text-size")
    for (const mode of ["normal", "compact", "dense", "minimal"]) {
      sheet.dataset.fit = mode
      if (sheet.getBoundingClientRect().height <= space) return
    }
    // Низкие окна в альбомной ориентации или крупная системная гарнитура.
    let size = parseFloat(getComputedStyle(choices).fontSize)
    while (size > 9 && sheet.getBoundingClientRect().height > space) {
      size -= .25
      sheet.style.setProperty("--text-size", size + "px")
    }
  }

  startQuestionnaire(questions, { ...options, onStep: fitGrid, onFinish: fitGrid })
  new ResizeObserver(fitGrid).observe(session)
  document.fonts.ready.then(fitGrid)
}
