import { Navigate, useNavigate, useLocation, useSearchParams } from "react-router-dom"
import type { TestSource } from "../../../types/tests/baseTest"
import { TestRunner } from "./TestRunner"

export interface TestStepConfig<T> extends TestSource<T> {
    id: string
    secondIntroPath?: string
}

export interface ChainedResultsState {
    [id: string]: { tasks: unknown[]; completionTimeSeconds: number }
}

// Каждый шаг связывает свой тип заданий с соответствующим компонентом.
export function testStep<T>({ id, secondIntroPath, ...source }: TestStepConfig<T>) {
    return {
        id,
        secondIntroPath,
        // При смене id React создаёт новый TestRunner со своим таймером и первым вопросом.
        render: (finish: (tasks: T[], seconds: number) => void) =>
            <TestRunner key={id} source={source} onFinish={finish} />,
    }
}

interface ChainedTestConfig {
    steps: ReturnType<typeof testStep>[]
    resultPath: string
}

export function createChainedTest({ steps, resultPath }: ChainedTestConfig) {
    return function ChainedTest() {
        const navigate = useNavigate()
        const location = useLocation()
        const [params] = useSearchParams()
        const index = Number(params.get("step") ?? 0)
        const results: ChainedResultsState = location.state?.chainedResults ?? {}
        const current = steps[index]
        // Прямая ссылка на вторую часть без ответов первой не даёт полного результата.
        if (!current || steps.slice(0, index).some(step => !results[step.id]?.tasks?.length)) {
            return <Navigate to={location.pathname} replace />
        }
        return current.render((tasks, completionTimeSeconds) => {
            // Сохраняем ответы предыдущих частей. Номер шага в адресе отвечает только за выбор экрана.
            const chainedResults = { ...results, [current.id]: { tasks, completionTimeSeconds } }
            const nextStepIndex = index + 1
            const next = steps[nextStepIndex]
            if (next?.secondIntroPath) {
                navigate(next.secondIntroPath, { state: { chainedResults, nextStepIndex } })
            } else {
                navigate(next ? "?step=" + nextStepIndex : resultPath, { state: { chainedResults } })
            }
        })
    }
}
