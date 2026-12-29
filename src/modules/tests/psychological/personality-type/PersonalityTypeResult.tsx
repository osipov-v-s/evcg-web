import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../../../app/providers/AuthProvider"
import { useEffect, useState } from "react"
import { TestResultResponse } from "../../../../shared/types/test.types"
import toast, { Toaster } from "react-hot-toast"
import { Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion"
import { PersonalityTypeProfession, PersonalityTypeTask } from "./types"
import api, { getBaseUrl } from "../../../../shared/api/api"
import { testApi } from "../../api/psychologicalTestApi"
import { sortByParam } from "../../lib/sortByParams"
import { Button } from "../../../../shared/ui/Button/Button"
import { useTestResult } from "../../results/useTestResult"
import { time } from "console"
import { ResultCard } from "../../results/ResultCard/ResultCard"
import { TestResultLayout } from "../../results/TestResultLayout/TestResultLayout"

export const PersonalityTypeResult = () => {
    const location = useLocation()
    const { getToken } = useAuth()

    const [personalityTypeProfessions, setPersonalityTypeProfessions] = useState<PersonalityTypeProfession[]>()

    const {result, loading} = useTestResult({
        testType: "Professional-Orientation-Holland",
        extractInputData: (state) => state?.hollandTasks,
        calculateResult: (personalityTypeTasks, time) => ({
            ...calculateResults(personalityTypeTasks),
            completionTimeSeconds: time || 0
        }),
        transformResponse: (response) => ({
            ...response, 
            psychParams: sortByParam(response.psychParams)
        })
    })

    useEffect(() => {
        const loadProfessions = async () => {
            try {
                const response = await api.get(`${getBaseUrl()}/public/prof_holland/data/profHollandTypes.json`)
                setPersonalityTypeProfessions(response.data as PersonalityTypeProfession[])
            } catch (err) {
                console.error(`Ошибка при загрузке профессий ${err}`)
                toast.error("Проверьте интернет соединение")
            }
        }
        loadProfessions()
    }, [])


    // Каждый выбор добавляет балл типу выбранной профессии. Код типа служит ключом для описания из profHollandTypes.json.
    const calculateResults = (answers: PersonalityTypeTask[]) => {
        const stats = answers.reduce<Record<string, number>>((acc, question) => {
            const selectedOption = question.options.find(opt => opt.id === question.userAnswer)
            if (selectedOption?.type)
                acc[selectedOption.type] = (acc[selectedOption.type] || 0) + 1
            return acc

        }, {})
        const resultsArray = Object.entries(stats).map(([name, param]) => ({ name, param }))
        return {
            testTypeName: "Professional-Orientation-Holland" as const,
            psychParams: resultsArray
        }
    }
    if (!result || !personalityTypeProfessions || loading) return (<>
        <p>Загрузка теста...</p>
    </>)
    const renderProfessionCard = (param: { name: string; param: number }, profession: PersonalityTypeProfession) => {
        const isHigh = param.param >= 10

        return (
            <ResultCard key={param.name} highlight={isHigh}>
                <p>
                    {isHigh && <b>{profession.title} : {param.param} </b> }
                    {!isHigh && <>{profession.title} : {param.param}</>}
                </p>
                <p>{profession.short}</p>
                <p>{profession.description}</p>
                <p><strong>Подходящие профессии:</strong> {profession.suitable_professions}</p>
                <p><strong>Ключевые качества:</strong> {profession.traits}</p>
            </ResultCard>
        )
    }
    return (<>
        <TestResultLayout title="Результаты профориентации по методике Холланда">
            <div className="results-list w-full scroll-y">
                {result.psychParams.map(param => {
                    const profession = personalityTypeProfessions.find(prof => prof.name === param.name)
                    if (!profession) return null
                    return renderProfessionCard(param, profession)
                })}
            </div>
        </TestResultLayout>
        <Toaster />
    </>)

}
