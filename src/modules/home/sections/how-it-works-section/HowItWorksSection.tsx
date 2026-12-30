import "./HowItWorksSection.css"

const steps = [
    {
        title: "Создай профиль",
        text: "При регистрации выбери «Школьник». После входа укажи свою школу и класс.",
    },
    {
        title: "Выбери тест",
        text: "Начни с интересной темы. Перед стартом ты увидишь инструкцию и узнаешь, сколько времени займут задания.",
    },
    {
        title: "Изучи результат",
        text: "Прочитай разбор и подумай, что хочется попробовать. К разбору можно вернуться в разделе «Результаты».",
    },
]

export function HowItWorksSection() {
    return (
        <section id="how">
            <h2>Как это работает?</h2>
            <div className="pv-steps">
                {steps.map((step, index) => (
                    <article key={step.title}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}
