import { useState, type KeyboardEvent } from "react"
import { ActionButton } from "../../../ui/action-button/ActionButton"
import type { BaseTestComponentProps } from "../../../../types/tests/baseTest"
import { TestSession } from "../../engine/TestSession"
import "./ConstantSumSlider.css"

export interface SliderData {
    id: number
    text: string
    value: number
    min: number
    max: number
}

const budget = 10
const sum = (items: SliderData[]) => items.reduce((total, item) => total + item.value, 0)

export function ConstantSumSlider<T extends SliderData>({
    tasks, setTasks, navigateToResults, timerString, countdown,
}: BaseTestComponentProps<T[]>) {
    const [index, setIndex] = useState(0)
    const group = tasks[index]
    // Отрицательный остаток показывает величину превышения. Сохраняем его для подсказки «Убери …».
    const remaining = budget - sum(group)
    const last = index === tasks.length - 1
    const balance = remaining > 0 ? "Осталось " + remaining : remaining < 0 ? "Убери " + -remaining : "Готово"

    function change(target: T, points: number) {
        // Ограничиваем отдельный ответ. Сумма ограничивает только переход дальше.
        const value = Math.max(target.min, Math.min(target.max, points))
        const updated = group.map(item => item.id === target.id ? { ...item, value } : item)
        setTasks(tasks.map((items, i) => i === index ? updated : items))
    }

    // End отдаёт варианту только свободные баллы и сохраняет значения остальных утверждений.
    function onKey(event: KeyboardEvent, item: T) {
        if (event.ctrlKey || event.metaKey || event.altKey) return
        const { value } = item
        const keys: Record<string, number> = {
            ArrowUp: value + 1, ArrowRight: value + 1, "+": value + 1,
            ArrowDown: value - 1, ArrowLeft: value - 1, "-": value - 1,
            Home: item.min, End: value + Math.max(0, remaining),
        }
        const next = /^[0-9]$/.test(event.key) ? Number(event.key) : keys[event.key]
        if (typeof next !== "number") return
        event.preventDefault()
        change(item, next)
    }

    return (
        <TestSession layout="roles" index={index} countdown={countdown} timerString={timerString}
            answered={tasks.map(items => sum(items) === budget)} dirty={tasks.some(items => sum(items) > 0)}
            back={index > 0 ? () => setIndex(index - 1) : undefined}
            next={{
                label: last ? "Завершить" : "Дальше", disabled: remaining !== 0,
                run: () => last ? navigateToResults() : setIndex(index + 1)
            }}>
            <div id="ts-prompt">
                <div>
                    <h2 id="ts-question" tabIndex={-1}>Распредели {budget} баллов</h2>
                    <p>Чем чаще ты так поступаешь в команде, тем больше баллов отдай этому варианту.</p>
                </div>
                <div className={"ts-balance" + (remaining === 0 ? " ts-ready" : remaining < 0 ? " ts-over" : "")}>
                    <span role="status">{balance}</span>
                    <div id="ts-tokens" aria-hidden="true">
                        {Array.from({ length: budget }, (_, i) =>
                            <span key={i} className={i < budget - remaining ? "ts-used" : undefined} />)}
                    </div>
                </div>
            </div>
            <ol id="ts-choices" aria-labelledby="ts-question">
                {group.map(item => {
                    const label = "ts-statement-" + item.id
                    return (
                        <li key={item.id} className={"ts-statement" + (item.value > 0 ? " ts-allocated" : "")}>
                            <span id={label} className="ts-statement-text">{item.text}</span>
                            <div className="ts-stepper">
                                <ActionButton aria-label="Убрать балл" aria-describedby={label} tabIndex={-1}
                                    disabled={item.value === item.min} onClick={() => change(item, item.value - 1)}>
                                    <span aria-hidden="true">−</span>
                                </ActionButton>
                                <span className="ts-points" role="spinbutton" tabIndex={0}
                                    aria-labelledby={label} aria-describedby="ts-keys"
                                    aria-valuemin={item.min} aria-valuemax={item.max} aria-valuenow={item.value}
                                    onKeyDown={event => onKey(event, item)}>{item.value}</span>
                                <ActionButton iconOnly icon="plus" aria-label="Добавить балл" aria-describedby={label}
                                    tabIndex={-1} disabled={item.value === item.max} onClick={() => change(item, item.value + 1)} />
                            </div>
                        </li>
                    )
                })}
            </ol>
            <span className="sr-only" id="ts-keys">Меняй баллы стрелками или цифрами. Home обнуляет ответ, End отдаёт ему остаток.</span>
        </TestSession>
    )
}
