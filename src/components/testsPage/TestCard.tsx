import "./css/cardBase.css"
import "./css/cardContent.css"
import "./css/cardResult.css"

import { FC, memo } from "react"
import { Stage, TestItem } from "./TestsData"
import { Timer, FileQuestion, ArrowRight, CheckCheck, Lock } from "lucide-react"

interface TestItemProps {
    item: TestItem
    dataId: string
    isAvailable?: boolean
    isComplete?: boolean
    onClick: (path: string) => void
    resultOnClick: (item: TestItem) => void
    stage?: Stage
}

const getDeclension = (count: number, titles: [string, string, string]) => {
    const cases = [2, 0, 1, 1, 1, 2]
    return titles[
        count % 100 > 4 && count % 100 < 20 ? 2 : cases[Math.min(count % 10, 5)]
    ]
}

export const TestCard: FC<TestItemProps> = memo(({
    item,
    dataId,
    isAvailable,
    isComplete,
    onClick,
    resultOnClick,
    stage
}) => {
    const handleClick = () => {
        if (!isAvailable) return
        if (item.path) onClick(item.path)
    }
    const startLabel = stage === undefined ? "К тесту" : stage === 0 ? "До VR" : "После VR"
    const resultLabel = stage === 2 ? "Сравнить" : stage === 1 ? "Итог до VR" : "Результат"

    return (
        <article className="test-card-wrapper catalog-cover" data-cover={dataId} data-test-id={dataId}>
            <h2>{item.label}</h2>
            <div className="test-selection-item-info">
                <span><Timer /> {item.time} {getDeclension(item.time, ["минута", "минуты", "минут"])}</span>
                <span><FileQuestion /> {item.questionscount} {getDeclension(item.questionscount, ["вопрос", "вопроса", "вопросов"])}</span>
            </div>
            <div className="catalog-actions">
                {stage === 2 && <span><CheckCheck /> Оба этапа</span>}
                {(isComplete || stage === 1 || stage === 2) && (
                    <button type="button" className="test-selection-result" onClick={() => resultOnClick(item)}>
                        <CheckCheck /> {resultLabel}
                    </button>
                )}
                <button type="button" className="test-selection-item" disabled={!isAvailable} onClick={handleClick}>
                    {stage === 2 ? "К тесту" : startLabel} <ArrowRight />
                </button>
                {stage === 0 && <button type="button" disabled><Lock /> После VR</button>}
            </div>
        </article>
    )
})
