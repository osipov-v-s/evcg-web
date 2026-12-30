import { useState } from "react"
import { ActionButton } from "../../../ui/action-button/ActionButton"
import { TestSession } from "../../engine/TestSession"
import type { BaseTestComponentProps } from "../../../../types/tests/baseTest"
import { firstQuestion, move } from "../../../../utils/tests/choiceNavigation"
import { Diagram } from "./Diagram"
import "./SingleChoiceQuestion.css"

export interface Task {
    id: number
    taskNumber: number
    text?: string | null
    options: Option[]
    imageUrl?: string
    answer?: number
    userAnswer: number
}

export interface Option {
    id: number
    text: string
    isPicked: boolean
}

export function SingleChoiceQuestion({
    tasks, setTasks, navigateToResults, layout = "pair", hideSkipButton, timerString,
    countdown, edition, profession, description,
}: BaseTestComponentProps<Task>) {
    const [position, setPosition] = useState(firstQuestion)
    const { index, returnTo, skipped } = position
    const task = tasks[index]
    const last = index === tasks.length - 1
    const answered = tasks.map(item => item.options.some(option => option.isPicked))
    const numeric = layout === "logic" || layout === "range"
    const prompt = task.text || (layout === "logic" ? "Какая фигура подходит на место пропуска?" : "Какое занятие тебе ближе?")

    function go(action: Parameters<typeof move>[1]) {
        setPosition(move(position, action, tasks.length))
    }

    // Для подсчёта по Климову нужен флаг isPicked, другим методикам нужен id в userAnswer.
    // Обновляем оба поля за один выбор и сохраняем дополнительные свойства вариантов.
    function choose(id: number) {
        setTasks(tasks.map((item, i) => i !== index ? item : {
            ...task,
            options: task.options.map(option => ({ ...option, isPicked: option.id === id })),
            userAnswer: id,
        }))
        go("answer")
    }

    // На последнем вопросе можно изменить выбор до подтверждения. Для перехода к знаниям VR ответ обязателен.
    const next = last ? {
        label: profession ? "К части 2" : "Завершить",
        disabled: !!profession && !answered[index],
        run: () => navigateToResults(),
    } : !hideSkipButton ? {
        label: answered[index] ? "Дальше" : "Пропустить",
        soft: true,
        run: () => go(answered[index] ? "answer" : "skip"),
    } : undefined

    return (
        <TestSession layout={layout} index={index} answered={answered} skipped={skipped}
            edition={edition} profession={profession} description={description}
            countdown={countdown} timerString={timerString}
            back={index > 0 || returnTo !== undefined ? () => go("back") : undefined}
            review={returnTo === undefined ? () => go("review") : undefined} next={next}>
            <div className="ts-task">
                <div id="ts-prompt"><h2 id="ts-question" tabIndex={-1}>{prompt}</h2></div>
                {task.imageUrl && <Diagram key={task.imageUrl} image={task.imageUrl} number={index + 1} logic={layout === "logic"} />}
                <div className="ts-answers">
                    <div className="ts-choices" id="ts-choices" role="group" aria-labelledby="ts-question">
                        {task.options.map((option, i) => {
                            const key = String((i + 1) % 10)
                            return (
                                <ActionButton key={option.id} className="ts-answer" fullWidth
                                    tone={answered[index] && !option.isPicked ? "soft" : "primary"}
                                    aria-pressed={!!option.isPicked} aria-keyshortcuts={key}
                                    onClick={event => { if (event.detail <= 1) choose(option.id) }}>
                                    <span className="ts-answer-text">{option.text}</span>
                                    {!numeric && <kbd aria-hidden="true">{key}</kbd>}
                                </ActionButton>
                            )
                        })}
                    </div>
                    {layout === "range" && <div id="ts-endpoints">
                        <span>1 · Совсем не про меня</span><span>10 · Точно про меня</span>
                    </div>}
                </div>
            </div>
        </TestSession>
    )
}
