import { useEffect, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { specialistsAPI } from "../../../api/specialistApi"
import { createVrTest, RawTask } from "../engine/createVrTest"
import { StatusMessage } from "../../ui/status-message/StatusMessage"
import api from "../../../api/api"
import { getVrStage } from "../../../services/tests/vr/getVrStage"
import { vrTestApi } from "../../../api/vrTestApi"
import { useAuth } from "../../../hooks/useAuth"

export const VrTestPage = () => {
    const { professionId } = useParams<{ professionId: string }>()
    const [professionName, setProfessionName] = useState<string>("")

    const { getToken } = useAuth()
    const token = getToken()
    const [error, setError] = useState(false)
    const [attempt, setAttempt] = useState(0)
    const [questionFile, setQuestionFile] = useState<"before.json" | "after.json" | null>(null)

    useEffect(() => {
        if (!professionId) return
        let cancelled = false
        setError(false)
        setQuestionFile(null)
        const getProfessionById = async () => {
            try {
                const [professions, tests] = await Promise.all([
                    specialistsAPI.getProfessions(),
                    vrTestApi.getMyTestsByProfessionId(token, professionId)
                ])
                if (cancelled) return
                const profession = professions.find(p => String(p.id) === professionId)
                if (!profession) {
                    setError(true)
                    return
                }
                setProfessionName(profession.name)
                // Файл заданий на знания зависит от завершённых этапов по профессии. Параметр step выбирает часть текущего опроса.
                setQuestionFile(getVrStage(tests) === 0 ? "before.json" : "after.json")
            } catch {
                if (!cancelled) setError(true)
            }
        }
        getProfessionById()
        return () => {
            cancelled = true
        }
    }, [professionId, token, attempt])

    // Сохраняем один тип компонента для текущей профессии и этапа, чтобы рендер страницы не сбросил ответы.
    const Component = useMemo(() => {
        if (!professionId || !professionName || !questionFile) return null
        return createVrTest({
            profession: professionName,
            stage: questionFile === "before.json" ? "До VR" : "После VR",
            resultPath: `/tests/vr/${professionId}/results`,
            fetchSingleChoice: async () => {
                const { data } = await api.get<{ tasks: RawTask[] }>(
                    "/public/professions_questionnaire/data/generic_questions.json"
                )
                return data.tasks.map((task) => ({
                    ...task,
                    text: (task.text ?? "").replace(/\{profession\}/g, professionName),
                }))
            },
            fetchMultipleChoice: async () => {
                const { data } = await api.get<{ data: RawTask[] }>(
                    `/public/vr_tests/${professionId}/${questionFile}`
                )
                return data.data
            },
        })
    }, [professionId, professionName, questionFile])

    if (!professionId) return <StatusMessage variant="error" title="Профессия не найдена" message="Выбери профессию в каталоге VR-тестов." />
    if (error) {
        return (
            <StatusMessage
                variant="error"
                title="Не удалось открыть VR-тест"
                message="Не получилось определить профессию или этап теста."
                actionText="Повторить"
                onAction={() => setAttempt(value => value + 1)}
            />
        )
    }
    if (!professionName || !Component) return <StatusMessage variant="loading" title="Загружаем тест…" message="Определяем этап для выбранной профессии." />
    return <Component />
}
