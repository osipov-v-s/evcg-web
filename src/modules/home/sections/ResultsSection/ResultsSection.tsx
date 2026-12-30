import { Icon } from "../../../../shared/ui/Icon/Icon"
import "./ResultsSection.css"

const exampleRoles = [
    { name: "Мыслитель", score: 16, width: "89%" },
    { name: "Координатор", score: 12, width: "67%" },
    { name: "Исполнитель", score: 9, width: "50%" },
]

export function ResultsSection() {
    return (
        <section className="pv-outcome" id="results">
            <div>
                <h2>Что будет в результате?</h2>
                <p>Например, тест «Групповые роли» покажет, что ты чаще делаешь в команде. Одни придумывают идеи, другие помогают договориться или доводят дело до конца.</p>
                <aside>
                    <Icon name="idea" />
                    <p><strong>Выбор за тобой.</strong> Результат подсказывает, что можно попробовать. Со временем твои интересы могут измениться.</p>
                </aside>
            </div>
            <div className="pv-report">
                <small>Пример результата</small>
                <h3>Твоя роль в команде</h3>
                {exampleRoles.map(({ name, score, width }) => (
                    <div key={name}>
                        <div className="pv-bar">{name} <span>{score} баллов</span></div>
                        <div className="pv-track" aria-hidden="true"><i style={{ width }} /></div>
                    </div>
                ))}
                <p>Ты часто предлагаешь новые идеи. В следующем школьном проекте попробуй придумать несколько способов решить одну задачу.</p>
            </div>
        </section>
    )
}
