const vr = getVrContext(new URLSearchParams(location.search))
const questions = vrKnowledge[vr.profession][vr.stage]
const required = 2
const choices = document.getElementById("choices")
const template = document.getElementById("option")
const selection = document.getElementById("selection")

document.title = vr.title + " · Вопросы о профессии · ПрофиВектор"
document.getElementById("test-title").textContent = vr.title
document.getElementById("edition").textContent = vr.stageName + " · Часть 2"
function updateRestartLink() {
  document.getElementById("restart-both").href = vr.interestUrl()
}
updateRestartLink()
document.getElementById("dark").addEventListener("change", updateRestartLink)

function showOptions(item, saved, save) {
  const values = saved ?? item.options.map(() => false)
  const rows = item.options.map((text, index) => {
    const row = template.content.firstElementChild.cloneNode(true)
    const input = row.querySelector("input")
    const key = String((index + 1) % 10)
    row.querySelector(".statement-text").textContent = text
    row.querySelector("kbd").textContent = key
    input.setAttribute("aria-keyshortcuts", key)
    input.checked = values[index]
    input.addEventListener("change", () => {
      values[index] = input.checked
      update()
    })
    return { row, input }
  })

  function update() {
    const count = values.filter(Boolean).length
    const ready = count === required
    selection.textContent = "Выбрано " + count + " из " + required
    selection.parentElement.classList.toggle("ready", ready)
    for (const { row, input } of rows) {
      input.disabled = ready && !input.checked
      row.classList.toggle("allocated", input.checked)
    }
    save(values, ready)
  }

  choices.replaceChildren(...rows.map(entry => entry.row))
  update()
}

startGridQuestionnaire(questions, { renderAnswers: showOptions })
