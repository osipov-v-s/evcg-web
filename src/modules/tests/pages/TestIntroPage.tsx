import "./TestIntroPage.css"

import { useEffect, useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import api, { getBaseUrl } from "../../../shared/api/api"
import { useNavigate, useLocation } from "react-router-dom"
import { Button } from "../../../shared/ui/Button/Button"
import { Icon } from "../../../shared/ui/Icon/Icon"

interface TestIntroPageProps {
    testDescriptionPath: string
    testNavigation: string
}

interface TestDescription {
    testId: string
    title: string
    summary: string
    fullDescription: string
    timeHint: string
}

// Отдельная инструкция нужна для прямого входа по /intro. Из каталога открывается TestStartDialog.
export const TestIntroPage = ({ testDescriptionPath, testNavigation }: TestIntroPageProps) => {
    const navigate = useNavigate()
    const location = useLocation()
    const [description, setDescription] = useState<TestDescription>()

    useEffect(() => {
        const loadTestDescription = async () => {
            try {
                const response = await api.get(`${getBaseUrl()}/${testDescriptionPath}`)
                const descriptioTemp = response.data
                setDescription(descriptioTemp)
            } catch (err) {
                console.log(err)
                toast.error("Ошибка при загрузке данных")
            }
        }
        loadTestDescription()
    }, [testDescriptionPath])

    const handleStartTest = () => {
        // Получаем индекс следующего шага (если он был передан через location.state)
        const nextStepIndex = location.state?.nextStepIndex

        // Если был передан конкретный шаг — добавляем query-параметр ?step=X
        const targetPath = nextStepIndex !== undefined
            ? `${testNavigation}?step=${nextStepIndex}`
            : testNavigation

        // Переходим обратно на страницу теста, сохраняя накопленное состояние (chainedResults)
        navigate(targetPath, {
            state: location.state,
        })
    }

    if (!description) {
        return <p>Загрузка описания теста...</p>
    }

    return (
        <div className="intro-wrapper">
            <div className="intro-container">
                <div className="intro-description">
                    <span>{description.fullDescription}</span>
                </div>

                <div className="intro-options">
                    <Button
                        label="Начать тест"
                        variant="timer"
                        timerSeconds={5}
                        icon={<Icon name="arrow-right" />}
                        onClick={handleStartTest}
                    />
                </div>
            </div>
        </div>
    )
}
