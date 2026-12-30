// Одна профессия и один момент опроса для обеих частей VR-теста.
function getVrContext(params) {
  const names = {
    engineer: "Горный инженер",
    master: "Горный мастер",
    driver: "Водитель карьерного самосвала",
    explosives: "Специалист буровзрывных работ",
    rescuer: "Горноспасатель",
  }
  const key = params.get("profession")
  const profession = Object.hasOwn(names, key) ? key : "engineer"
  const stage = params.get("stage") === "after" ? "after" : "before"
  const dark = document.getElementById("dark")
  if (params.get("theme") === "dark") dark.checked = true
  function query() {
    const search = new URLSearchParams({ profession, stage })
    if (dark.checked) search.set("theme", "dark")
    return search
  }
  return {
    profession, stage, title: names[profession],
    stageName: stage === "after" ? "После VR" : "До VR",
    interestUrl: () => "single-choice.html?test=vr&" + query(),
    knowledgeUrl: () => "multiple-choice.html?" + query(),
  }
}
