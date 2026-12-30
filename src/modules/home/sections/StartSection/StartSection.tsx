import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import "./StartSection.css"

export function StartSection() {
    return (
        <section className="pv-finish">
            <div>
                <h2>С чего хочешь начать?</h2>
                <p>Выбери тест, который тебе интересен.</p>
            </div>
            <ActionButton href="#tests" tone="surface" icon="arrow-right" iconPosition="right">Выбрать тест</ActionButton>
        </section>
    )
}
