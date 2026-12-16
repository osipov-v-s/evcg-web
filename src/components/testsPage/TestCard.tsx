import React, { FC, memo } from "react"
import { Stage, TestItem } from "./TestsData"
import { Timer, FileQuestion, ArrowRight, Check } from "lucide-react"
import { Button } from "../ui/reusable/button"

import commonTestsPHImage from "../../res/home-imgs/common-tests-ph-image.webp"
import vrTestsPHImage from "../../res/home-imgs/vr-tests-ph-image.webp"

interface TestItemProps {
    item: TestItem
    dataId: string
    index: number
    isAvailable?: boolean
    isComplete?: boolean
    onClick: (path: string) => void
    resultOnClick: (item: TestItem) => void
    stage?: Stage
}

interface StageInfo {
    text: string
    className?: string
    icon?: React.ReactNode
}

const getDeclension = (count: number, titles: [string, string, string]) => {
    const cases = [2, 0, 1, 1, 1, 2]
    return titles[
        count % 100 > 4 && count % 100 < 20 ? 2 : cases[Math.min(count % 10, 5)]
    ]
}

const getStageLabel = (isComplete?: boolean, stage?: Stage): StageInfo | null => {
    if (isComplete || stage === 2)
        return { text: "Завершено", className: "test-stage-complete", icon: <Check /> }
    if (stage === 0)
        return { text: "До VR сим.", className: "test-stage-before", icon: <ArrowRight /> }
    if (stage === 1)
        return { text: "После VR сим.", className: "test-stage-after", icon: <ArrowRight /> }
    if (!isComplete)
        return { text: "Начать тест", className: "test-stage-complete", icon: <ArrowRight /> }
    return null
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

    const stageInfo = getStageLabel(isComplete, stage)
    const isVr = stage !== undefined && stage !== null
    const imageSrc = isVr ? vrTestsPHImage : commonTestsPHImage

    return (
        <div className={`test-grid-item ${!isAvailable ? "locked" : ""} ${isComplete ? "complete" : ""}`} onClick={handleClick} data-test-id={dataId}>
            <div className="test-item-bg">
                <img src={imageSrc} alt="" loading="lazy" draggable={false} />
            </div>

            <div className="test-item-content">
                <div className="test-item-header">
                    <h2 className="test-item-title">{item.label}</h2>
                    <span className="test-item-author">{item.author}</span>
                </div>

                <div className="test-item-info">
                    <div className="test-item-hint">
                        <Timer />
                        <span>{item.time} {getDeclension(item.time, ["минута", "минуты", "минут"])}</span>
                    </div>

                    <div className="test-item-hint">
                        <FileQuestion />
                        <span>{item.questionscount} {getDeclension(item.questionscount, ["вопрос", "вопроса", "вопросов"])}</span>
                    </div>
                </div>

                {stageInfo && (
                    <div className={`test-item-stage ${stageInfo.className}`}>{stageInfo.text} {stageInfo.icon}</div>
                )}

                {(isComplete || stage === 1) && (
                    <div className="test-item-options">
                        <Button label="Результаты теста" icon={<ArrowRight />} onClick={(e) => {
                            e.stopPropagation()
                            resultOnClick(item)
                        }} />
                        <p></p>
                    </div>
                )}
            </div>
        </div>
    )
})