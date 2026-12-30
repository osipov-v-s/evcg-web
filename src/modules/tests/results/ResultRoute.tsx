import { useLocation } from "react-router-dom"
import { testApi } from "../../../api/psychologicalTestApi"
import { useTestResult } from "../../../hooks/useTestResult"
import type { TestResultResponse } from "../../../types/test.types"
import { StatusMessage } from "../../ui/status-message/StatusMessage"
import { TestResultsPage } from "../TestResultsPage"

type RouteState = ReturnType<typeof useTestResult>

export function ResultRoute({ status }: { status: RouteState }) {
    if (status === "saving") return <StatusMessage variant="loading" title="Сохраняем результат" message="Подожди немного…" />
    if (status === "error") return <StatusMessage variant="error" title="Не удалось сохранить результат" message="Проверь соединение и список сохранённых работ в разделе «Результаты»." />
    return <TestResultsPage />
}

interface PsychRouteProps<T> {
    stateKey: string
    calculate: (tasks: T[], seconds: number, form: string | undefined, token: string) => TestResultResponse | Promise<TestResultResponse>
}

export function PsychResultRoute<T>({ stateKey, calculate }: PsychRouteProps<T>) {
    const { state } = useLocation()
    const tasks = state?.[stateKey]
    const status = useTestResult(Array.isArray(tasks) && tasks.length ? async token => {
        const result = await calculate(tasks, state.completionTimeSeconds ?? 0, state.temperamentForm, token)
        return { psychTest: await testApi.createTest(token, result) }
    } : null)
    return <ResultRoute status={status} />
}
