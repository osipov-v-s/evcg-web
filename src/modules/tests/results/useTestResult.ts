import { useLocation } from "react-router-dom"
import { TestResultResponse } from "../../../shared/types/test.types"
import { useAuth } from "../../../app/providers/AuthProvider"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { testApi } from "../api/psychologicalTestApi"


interface UseTestResultOption<TInput, TResult> {
    testType: string
    calculateResult: (data: TInput, time?: number ) => TestResultResponse
    extractInputData: (state: any) => TInput | null
    transformResponse?: (response: TestResultResponse) => TestResultResponse
}

// Страница методики решает, как извлечь ответы и посчитать баллы. Здесь выбираем между сохранением и просмотром.
export const useTestResult = <TInput, TResult> ({
    testType,
    calculateResult,
    extractInputData,
    transformResponse = (r) => r
}: UseTestResultOption<TInput, TResult>) => {
    const location = useLocation()
    const {getToken} = useAuth()
    const [result, setResult] = useState<TestResultResponse | null>(null)
    const [loading, setLoading] = useState(true)
    const isViewMode = location.state?.isViewMode || false

    useEffect(()=> {
        const processResult = async () => {
            try {
                // При повторном просмотре используем сохранённые баллы и выходим до вызова createTest.
                if (isViewMode && location.state?.psychTest){
                    setResult(transformResponse(location.state?.psychTest))
                    return
                }
                const token = getToken()
                // Ключ массива ответов в state зависит от методики и задаётся при создании теста.
                const inputData = extractInputData(location.state)
                if (!inputData) {
                    toast.error("Нет данных для обработки")
                    return
                }
                const calculatedResult = calculateResult(
                    inputData, 
                    location.state?.completionTimeSeconds
                )
                const saveResult = await testApi.createTest(token, calculatedResult)
                // Например, для показа самых сильных сторон первыми сортируем уже сохранённые баллы.
                setResult(transformResponse(saveResult))

            } catch(err) {
                console.error(err)
                toast.error("Ошибка при сохоанении результатов")
            } finally {
                setLoading(false)
            }
        }
        processResult()
    }, [])
    return {result, loading, isViewMode}
}
