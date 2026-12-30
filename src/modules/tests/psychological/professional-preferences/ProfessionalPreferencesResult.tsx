import { useNavigate } from "react-router-dom"
import { calculatePreferenceScores, PreferenceQuestion } from "../../../../services/tests/professional-preferences/scoring"
import { sortByParam } from "../../../../utils/data/sortByParams"
import { interpretationsDescriptions, interpretationsTranslate } from "../../../../assets/data/tests/professional-preferences/interpretations"
import { formatDateRU } from "../../../../utils/data/format/formatDate"
import { formatTime } from "../../../../utils/data/format/formatTime"
import { Button } from "../../../ui/button/Button"
import { Icon } from "../../../ui/icon/Icon"
import { useTestResult } from "../../../../hooks/useTestResult"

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
        </div>
    )
}
