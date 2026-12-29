import { useNavigate } from "react-router-dom"
import { calculatePreferenceScores, PreferenceQuestion } from "./scoring"
import { sortByParam } from "../../lib/sortByParams"
import { Toaster } from "react-hot-toast"
import { interpretationsDescriptions, interpretationsTranslate } from "./data/interpretations"
import { formatDateRU } from "../../../../shared/lib/formatDate"
import { formatTime } from "../../lib/formatTime"
import { Button } from "../../../../shared/ui/Button/Button"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { useClientTestResult } from "../../results/useClientTestResult"
import { useTestResult } from "../../results/useTestResult"

export const ProfessionalPreferencesResult = () => {
    const navigate = useNavigate()

    const { result, loading } = useTestResult({
        testType: "Professional-Preferences",
        extractInputData: (state) => state?.professionalPreferencesTask,
        // Баллы группируются по interpretation выбранного продолжения фразы. По тому же справочнику подписываем результат.
        calculateResult: (tasks, time) =>
            calculatePreferenceScores(tasks as PreferenceQuestion[], time),
        transformResponse: (response) => ({
            ...response,
            psychParams: sortByParam(response.psychParams),
        }),
    })

    if (loading || !result) {
        return (
            <div className="result-wrapper">
                <p>Загрузка результатов...</p>
                <Toaster />
            </div>
        )
    }

    return (
        <div className="result-wrapper">
            <h3>Результаты теста «Профессиональные предпочтения»:</h3>

            <div className="results-list">
                {result.psychParams.map((param) => {
                    const title = interpretationsTranslate[param.name] || param.name
                    const description = interpretationsDescriptions[param.name]
                    const isHigh = param.param >= 6

                    return (
                        <div className={`result-card ${isHigh ? "active-anchor" : ""}`} key={param.name}>
                            <p className="result-title">
                                {isHigh ? (
                                    <b>{title}: {param.param} (из 12)</b>
                                ) : (
                                    `${title}: ${param.param} (из 12)`
                                )}
                            </p>
                            {description && <p className="description-text">{description}</p>}
                        </div>
                    )
                })}
            </div>

            <div className="result-footer">
                {result.createdAt && (
                    <p>Дата прохождения: {formatDateRU(result.createdAt)}</p>
                )}

                {result.completionTimeSeconds !== undefined && result.completionTimeSeconds > 0 && (
                    <p>
                        Пройдено за: {formatTime(Math.floor(result.completionTimeSeconds / 60))} : {formatTime(result.completionTimeSeconds % 60)}
                    </p>
                )}

                <div className="result-actions">
                    <Button label="Назад к тестам" icon={<Icon name="arrow-left" />} onClick={() => navigate("/tests")} />
                </div>
            </div>

            <Toaster />
        </div>
    )
}
