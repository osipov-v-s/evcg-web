import { useLocation, useParams } from "react-router-dom"
import { vrTestApi } from "../../../api/vrTestApi"
import { useTestResult } from "../../../hooks/useTestResult"
import { calcResults } from "../../../services/tests/vr/scoring"
import { ResultRoute } from "../results/ResultRoute"

export interface ChainedResults {
    testFirstStep: { tasks: any[]; completionTimeSeconds: number }
    testSecondStep: { tasks: any[]; completionTimeSeconds: number }
}

export function VrTestResultPage() {
    const { professionId } = useParams()
    const { state } = useLocation()
    const answers: ChainedResults | undefined = state?.chainedResults
    const status = useTestResult(professionId && answers?.testFirstStep && answers.testSecondStep ? async token => {
        const results = calcResults(answers, Number(professionId))
        const responses = await Promise.allSettled(results.map(result => vrTestApi.createTest(token, result)))
        // Повторная отправка всей пары может создать дубликат уже записанной части.
        return responses.some(response => response.status === "rejected")
            ? { saveWarning: "Не удалось подтвердить сохранение обеих частей VR-теста. Ниже показаны данные с сервера." }
            : {}
    } : null)
    return <ResultRoute status={status} />
}
