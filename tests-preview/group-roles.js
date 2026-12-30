const budget = 10
const choices = document.getElementById("choices")
const template = document.getElementById("statement")
const remaining = document.getElementById("remaining")
const tokens = Array.from({ length: budget }, () => document.createElement("span"))
document.getElementById("tokens").append(...tokens)

function showGroup(statements, saved, save) {
  const values = saved ?? statements.map(() => 0)
  const rows = statements.map((text, index) => {
    const row = template.content.firstElementChild.cloneNode(true)
    const label = row.querySelector(".statement-text")
    const points = row.querySelector(".points")
    const minus = row.querySelector(".minus")
    const plus = row.querySelector(".plus")
    label.textContent = text
    label.id = "statement-" + index
    points.setAttribute("aria-labelledby", label.id)
    points.setAttribute("aria-valuemax", budget)
    for (const button of [minus, plus]) button.setAttribute("aria-describedby", label.id)

    function setPoints(value) {
      // Диапазон одного ответа не зависит от суммы по группе.
      values[index] = Math.max(0, Math.min(value, budget))
      update()
    }

    minus.addEventListener("click", () => setPoints(values[index] - 1))
    plus.addEventListener("click", () => setPoints(values[index] + 1))
    points.addEventListener("keydown", event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const value = values[index]
      const keys = {
        ArrowUp: value + 1, ArrowRight: value + 1, "+": value + 1,
        ArrowDown: value - 1, ArrowLeft: value - 1, "-": value - 1,
        Home: 0, End: value + Math.max(0, available()),
      }
      const target = /^[0-9]$/.test(event.key) ? Number(event.key) : keys[event.key]
      if (typeof target !== "number") return
      event.preventDefault()
      setPoints(target)
    })
    return { row, points, minus, plus }
  })

  function available() {
    return budget - values.reduce((sum, value) => sum + value, 0)
  }

  function update() {
    const left = available()
    remaining.textContent = left < 0 ? "Убери " + Math.abs(left) : left > 0 ? "Осталось " + left : "Готово"
    remaining.parentElement.classList.toggle("ready", left === 0)
    remaining.parentElement.classList.toggle("over", left < 0)
    tokens.forEach((token, index) => token.classList.toggle("used", index < budget - left))
    rows.forEach(({ row, points, minus, plus }, index) => {
      const value = values[index]
      row.classList.toggle("allocated", value > 0)
      points.textContent = value
      points.setAttribute("aria-valuenow", value)
      minus.disabled = value === 0
      plus.disabled = value === budget
    })
    save(values, left === 0)
  }

  choices.replaceChildren(...rows.map(entry => entry.row))
  update()
}

startGridQuestionnaire(roleGroups, { onGroup: showGroup })
