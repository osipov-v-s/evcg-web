import { useState } from "react"
import { Icon } from "../../../ui/icon/Icon"
import { TestSession } from "../../engine/TestSession"
import type { BaseTestComponentProps } from "../../../../types/tests/baseTest"
import "./MultipleChoiceQuestion.css"

export interface MultipleOption {
    id: number
    text: string
    correct?: boolean
    isChecked?: boolean
}

export interface MultipleTask {
    id: number
    taskNumber?: number
    text?: string | null
    options: MultipleOption[]
    imageUrl?: string
    userAnswer?: number | number[]
    userAnswers?: number[]
}

export function MultipleChoiceQuestion({
    tasks, setTasks, navigateToResults, timerString, countdown,
    edition, profession, description, checkRequired = 2,
}: BaseTestComponentProps<MultipleTask>) {
    const [index, setIndex] = useState(0)
    const task = tasks[index]
    const count = task.options.filter(option => option.isChecked).length
    const ready = count === checkRequired
    const last = index === tasks.length - 1

    function toggle(target: MultipleOption) {
        // После двух отметок разрешаем снять одну из них, чтобы ученик мог поменять ответ.
        if (!target.isChecked && count >= checkRequired) return
        const options = task.options.map(option => option.id === target.id
            ? { ...option, isChecked: !option.isChecked } : option)
        // Для расчёта знаний нужны id отмеченных вариантов. Берём их из нового списка, включая только что изменённый флажок.
        const selected = options.filter(option => option.isChecked).map(option => option.id)
        setTasks(tasks.map((item, i) => i === index
            ? { ...task, options, userAnswer: selected, userAnswers: selected } : item))
    }

    return (
        <TestSession layout="knowledge" index={index} profession={profession} edition={edition}
            countdown={countdown} timerString={timerString} description={description}
            answered={tasks.map(item => item.userAnswers?.length === checkRequired)}
            dirty={!!profession || tasks.some(item => item.userAnswers?.length)}
            back={index > 0 ? () => setIndex(index - 1) : undefined}
            next={{
                label: last ? "Завершить" : "Дальше", disabled: !ready,
                run: () => last ? navigateToResults() : setIndex(index + 1)
            }}>
            <div id="ts-prompt">
                <h2 id="ts-question" tabIndex={-1}>{task.text}</h2>
                <div className={"ts-balance" + (ready ? " ts-ready" : "")}>
                    <span id="ts-selection" role="status">Выбрано {count} из {checkRequired}</span>
                </div>
            </div>
            <div id="ts-choices" role="group" aria-labelledby="ts-question" aria-describedby="ts-limit">
                {task.options.map((option, i) => {
                    const key = String((i + 1) % 10)
                    return (
                        <label key={option.id} className={"ts-statement" + (option.isChecked ? " ts-allocated" : "")}>
                            <input type="checkbox" checked={!!option.isChecked} disabled={ready && !option.isChecked}
                                aria-keyshortcuts={key} onChange={() => toggle(option)} />
                            <span className="ts-mark" aria-hidden="true"><Icon name="check" /></span>
                            <span className="ts-statement-text">{option.text}</span>
                            <kbd aria-hidden="true">{key}</kbd>
                        </label>
                    )
                })}
            </div>
            <span className="sr-only" id="ts-limit">Выбери {checkRequired} варианта. Чтобы заменить ответ, сначала сними отметку.</span>
        </TestSession>
    )
}
