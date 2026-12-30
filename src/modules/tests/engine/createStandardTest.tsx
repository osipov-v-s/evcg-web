import { useNavigate } from "react-router-dom"
import type { TestSource } from "../../../types/tests/baseTest"
import { TestRunner } from "./TestRunner"

interface StandardTestConfig<T> extends TestSource<T> {
    resultPath: string
    stateKey: string
}

// Страница результата читает ответы по тому же stateKey через extractInputData.
export function createStandardTest<T>({ resultPath, stateKey, ...source }: StandardTestConfig<T>) {
    return function StandardTest() {
        const navigate = useNavigate()
        return (
            <TestRunner source={source} onFinish={(answers, completionTimeSeconds) =>
                navigate(resultPath, { state: { [stateKey]: answers, completionTimeSeconds } })
            } />
        )
    }
}
