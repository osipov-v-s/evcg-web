import React, { FC, memo, useCallback } from "react"
import { Stage, TestItem } from "./TestsData"
import { Timer, FileQuestion, ArrowRight, Check, CheckCheck } from "lucide-react"
import { Button } from "../ui/reusable/button"

import commonTestsPHImage from "../../res/home-imgs/common-tests-ph-image.webp"
import vrTestsPHImage from "../../res/home-imgs/vr-tests-ph-image.webp"
import { useSearchParams } from "react-router-dom"

interface TestItemProps {
    item: TestItem
    dataId: string
    isAvailable?: boolean
    isComplete?: boolean
    onClick: (path: string) => void
    resultOnClick: (item: TestItem) => void
    stage?: Stage
}

interface StageInfo {
    text: string
    className: string
    icon: React.ReactNode
}

const DECLENSION_CASES = [2, 0, 1, 1, 1, 2] as const

const getDeclension = (count: number, titles: [string, string, string]) => {
    const index =
        count % 100 > 4 && count % 100 < 20
            ? 2
            : DECLENSION_CASES[Math.min(count % 10, 5)]
    return titles[index]
}

const getStageLabel = (isComplete?: boolean, stage?: Stage): StageInfo | null => {
    if (isComplete || stage === 2)
        return { text: "Завершено", className: "test-stage-complete", icon: <Check /> }
    if (stage === 0)
        return { text: "До VR сим.", className: "test-stage-before", icon: <ArrowRight /> }
    if (stage === 1)
        return { text: "После VR сим.", className: "test-stage-after", icon: <ArrowRight /> }
    return { text: "Начать тест", className: "test-stage-complete", icon: <ArrowRight /> }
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
    const [searchParams] = useSearchParams()
    const view = searchParams.get("view") ?? "common"

    const isVr = stage !== undefined && stage !== null
    const imageSrc = isVr ? vrTestsPHImage : commonTestsPHImage
    const stageInfo = getStageLabel(isComplete, stage)

    const handleCardClick = useCallback(() => {
        if (isAvailable && item.path) onClick(item.path)
    }, [isAvailable, item.path, onClick])

    const handleTestClick = useCallback((e: React.MouseEvent) => {
        e.stopPropagation()
        if (isAvailable && item.path) onClick(item.path)
    }, [isAvailable, item.path, onClick])

    const handleResultClick = useCallback((e: React.MouseEvent) => {
        e.stopPropagation()
        resultOnClick(item)
    }, [item, resultOnClick])

    const beforeVRDone = stage !== undefined && stage >= 1
    const afterVRDone = stage !== undefined && stage >= 2

    const renderButtons = () => {
        if (view === "common") {
            return isComplete ? (
                <Button
                    label="Результаты"
                    icon={<CheckCheck />}
                    variant="done"
                    onClick={handleResultClick} />
            ) : (
                <Button
                    label="Пройти тест"
                    icon={<ArrowRight />}
                    onClick={handleTestClick} />
            )
        }

        if (afterVRDone) {
            return <Button
                label="Результаты (2 из 2)"
                variant="done"
                icon={<CheckCheck />}
                onClick={handleResultClick} />
        }

        return (
            <>
                {beforeVRDone ? (
                    <Button
                        label="Результаты (1 из 2)"
                        icon={<Check />}
                        variant="done"
                        onClick={handleResultClick} />
                ) : (
                    <Button
                        label="Пройти тест до VR"
                        icon={<ArrowRight />}
                        onClick={handleTestClick} />
                )}
                <Button
                    label="Пройти тест после VR"
                    icon={<ArrowRight />}
                    disabled={!beforeVRDone}
                    onClick={handleTestClick} />
            </>
        )
    }

    return (
        <div
            className={`test-grid-item ${!isAvailable ? "locked" : ""} ${isComplete ? "complete" : ""}`}
            onClick={handleCardClick}
            data-test-id={dataId}>

            <div className="test-item-bg">
                <img src={imageSrc} alt="" loading="lazy" draggable={false} />
            </div>

            <div className="test-item-content">
                <div className="test-item-header">
                    <h2 className="test-item-title">{item.label}</h2>

                    <div className="test-item-info">
                        <div className="test-hint-item">
                            <span>{item.author}</span>
                        </div>

                        <div className="test-time-hint">
                            <div className="test-hint-item">
                                <FileQuestion />
                                <span>
                                    {item.questionscount}{" "}
                                    {getDeclension(item.questionscount, ["вопрос", "вопроса", "вопросов"])}
                                </span>
                            </div>

                            <div className="test-hint-item">
                                <Timer />
                                <span>
                                    {item.time} {getDeclension(item.time, ["минута", "минуты", "минут"])}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="test-item-options" onClick={(e) => e.stopPropagation()}>
                    {renderButtons()}
                </div>
            </div>
        </div>
    )
})