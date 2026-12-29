// В каталоге форму выбирают до перехода. Прямая ссылка открывает форму A.
const formId = new URLSearchParams(location.search).get("form") === "B" ? "B" : "A"
document.getElementById("edition").textContent = "Форма " + formId
startQuestionnaire(temperamentQuestions[formId].map(text => ({ text })))
