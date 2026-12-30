import { TestResultResponse } from "../../types/testTypes"
import { VRTest } from "../../types/vrTests/VRTest"
import { TestItem } from "../testsPage/TestsData"
import { toSession } from "../testsPage/VRTests/results/sort"
import { directionsTranslate } from "../testsPage/interestsMap/interestsMapData"
import { orientationsTranslate } from "../testsPage/careerAnchors/careerAnchorsData"
import { interpretationsTranslate } from "../testsPage/professionalPreferences/professionalPreferencesData"
import { klimovTypeTranslate } from "../testsPage/klimov/klimovTypes"
import { temeperamentParamLabels } from "../testsPage/temperament/temperamentData"
import { calculateTemperament } from "../testsPage/temperament/temperamentResultCalc"
import { EysenckCircle } from "../testsPage/temperament/EysenckCircle"

const labels: Record<string, string> = {
    ...directionsTranslate, ...orientationsTranslate, ...interpretationsTranslate,
    ...klimovTypeTranslate, ...temeperamentParamLabels,
    engineering_thinking_level: "Верных ответов", iq_score: "Верных ответов",
    realistic: "Реалистичный тип", investigative: "Интеллектуальный тип", artistic: "Артистический тип",
    social: "Социальный тип", enterprising: "Предприимчивый тип", conventional: "Конвенциальный тип",
    plant: "Мыслитель", chairman: "Координатор", shaper: "Формирователь",
    company_worker: "Исполнитель", team_worker: "Коллективист",
    resource_investigator: "Разведчик", monitor_evaluation: "Оценщик", completer_finisher: "Доводчик",
}

export function PsychSummary({ item, result }: { item: TestItem, result: TestResultResponse }) {
    const scores = result.psychParams
    const values = Object.fromEntries(scores.map(score => [score.name, score.param]))
    const temperament = item.name === "Temperament" && Object.keys(temeperamentParamLabels).every(key => key in values)
        ? calculateTemperament(result) : undefined
    const signed = item.name === "Interests-Map" || scores.some(score => score.param < 0)
    // Сравниваем величины внутри одной работы. Отрицательные значения идут влево от нуля.
    const scale = Math.max(1, ...scores.map(score => Math.abs(score.param)))

    return (
        <section>
            {result.completionTimeSeconds > 0 && <p>Время прохождения — {Math.floor(result.completionTimeSeconds / 60)} мин {result.completionTimeSeconds % 60} сек</p>}
            {temperament && <>
                <h3>{temperament.name}</h3>
                <p>{temperament.shortDescription}</p>
                {values.sincerity_score <= 4 && <EysenckCircle extraversion={values.extrav_introver_score} neuroticism={values.neirotizm_score} />}
            </>}
            <h3>{scores.length === 1 ? "Результат" : "Баллы по шкалам"}</h3>
            {scores.map(({ name, param }) => (
                <div className="saved-score" key={name}>
                    <div>{labels[name] ?? name}<strong>{param.toLocaleString("ru-RU")}</strong></div>
                    {scores.length > 1 && <div className={signed ? "score-track signed" : "score-track"} aria-hidden="true">
                        <i className={param < 0 ? "negative" : ""} style={{ width: Math.abs(param) / scale * (signed ? 50 : 100) + "%" }} />
                    </div>}
                </div>
            ))}
        </section>
    )
}

export function VrSummary({ tests }: { tests: VRTest[] }) {
    const sessions = toSession(tests)
    return (
        <section>
            <h3>Результаты опросов</h3>
            {sessions.map((session, index) => (
                <div className="saved-score" key={index}>
                    <h4>{index === 0 ? "До VR" : index === 1 ? "После VR" : "Опрос №" + (index + 1)}</h4>
                    {session.map(test => (
                        <div key={test.id ?? test.typeName}>
                            {test.typeName === "knowledge" ? "Знания" : test.typeName === "motivation" ? "Мотивация" : test.typeName}
                            <strong>{test.score ?? "—"}</strong>
                        </div>
                    ))}
                </div>
            ))}
        </section>
    )
}
