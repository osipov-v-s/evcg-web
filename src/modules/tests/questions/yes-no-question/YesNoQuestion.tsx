import { useState } from "react"
import { ActionButton } from "../../../ui/action-button/ActionButton"
import { TestSession } from "../../engine/TestSession"
import type { BaseTestComponentProps } from "../../../../types/tests/baseTest"
import "./YesNoQuestion.css"

export interface PositiveNegativeOption {
    id: number
    text: string
    // Только undefined означает, что вопрос ещё без ответа. false соответствует выбору «Нет».
    answer?: boolean
}

export function YesNoQuestion<T extends PositiveNegativeOption>({
    tasks, setTasks, navigateToResults, timerString, countdown, edition,
}: BaseTestComponentProps<T>) {
    const [index, setIndex] = useState(0)
    const current = tasks[index]

    function choose(answer: boolean) {
        const updated = tasks.map((task, i) => i === index ? { ...task, answer } : task)
        if (index === tasks.length - 1) {
            // До следующего рендера в tasks ещё нет последнего выбора. Передаём его вместе с остальными ответами.
            navigateToResults(updated)
            return
        }
        setTasks(updated)
        setIndex(index + 1)
    }

    return (
        <TestSession layout="binary" index={index} answered={tasks.map(task => task.answer !== undefined)}
            edition={edition} timerString={timerString} countdown={countdown}
            back={index > 0 ? () => setIndex(index - 1) : undefined}>
            <div id="ts-prompt">
                <h2 id="ts-question" tabIndex={-1}>{current.text}</h2>
            </div>
            <div className="ts-choices" id="ts-choices" role="group" aria-labelledby="ts-question">
                {[true, false].map((answer, i) => (
                    <ActionButton key={i} className="ts-answer" fullWidth icon={answer ? "check" : "close"}
                        tone={current.answer === !answer ? "soft" : "primary"}
                        aria-pressed={current.answer === answer} aria-keyshortcuts={String(i + 1)}
                        onClick={event => { if (event.detail <= 1) choose(answer) }}>
                        {answer ? "Да" : "Нет"}<kbd aria-hidden="true">{i + 1}</kbd>
                    </ActionButton>
                ))}
            </div>
        </TestSession>
    )
}
