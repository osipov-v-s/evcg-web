import "./css/cardBase.css"
import "./css/cardContent.css"
import "./css/cardResult.css"

import { FC, memo } from "react"
import { Stage, TestItem } from "./TestsData"
import { Timer, FileQuestion, ArrowRight, CheckCheck } from "lucide-react"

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
    const renderButtons = () => {
        if (stage === 0) {
            return (
            <div className="catalog-stage-actions">
                <button
                    type="button"
                    className="test-selection-result catalog-start-stage"
                    onClick={handleClick}>
                    Начать до VR
                </button>
                <button
                    type="button"
                    className="test-selection-result"
                    disabled={true}>
                    После VR
                </button>
            </div>)
        }
        if (stage === 1) {
            return (
                <div className="catalog-stage-actions">
                    <button
                        type="button"
                        className="test-selection-result"
                        onClick={() => resultOnClick(item)}>
                        Итог до VR
                    </button>
                    <button
                        type="button"
                        className="test-selection-result catalog-start-stage"
                        onClick={handleClick}>
                        Начать после VR
                    </button>
                </div>
            )
        }
        if (isComplete || stage === 2) {
            return (
                <button 
                    type="button" 
                    className="test-selection-result" 
                    onClick = {() => resultOnClick(item)}>
                    <span>Результаты</span>
                    <div className="test-selection-decal">
                        <ArrowRight/>
                    </div>
                </button>
            )
        }
    }
    
    return (
        <div className="test-card-wrapper catalog-cover" data-cover={dataId}>
            <button
                type="button"
                className={`test-selection-item ${!isAvailable ? "locked" : ""} ${isComplete ? "complete" : ""}`}
                data-test-id={dataId}
                disabled={!isAvailable}
                onClick={handleClick}>

                <div className="test-selection-item-label">
                    <div className="test-selection-item-name">
                        <h4>{item.label}</h4>
                        {item.author && <span>{item.author}</span>}
                        {item.stage !== undefined && <span>{`Выполнено ${item.stage} / 2`}</span>}
                    </div>
                </div>

                <div className="test-selection-item-info">
                    <div className="test-selection-item-hint">
                        <Timer />
                        <span>{item.time} {getDeclension(item.time, ["минута", "минуты", "минут"])}</span>
                    </div>

                    <div className="test-selection-item-hint">
                        <FileQuestion />
                        <span>{item.questionscount} {getDeclension(item.questionscount, ["вопрос", "вопроса", "вопросов"])}</span>
                    </div>
                </div>

                {stage === undefined && (
                    <span className="test-selection-decal">
                        {isComplete ? "Открыть тест" : "К тесту"} {isComplete ? <CheckCheck /> : <ArrowRight />}
                    </span>
                )}
            </button>
            {/* Этап определяет доступные действия до и после симуляции. */}
            {renderButtons()}
        </div>
    )
})