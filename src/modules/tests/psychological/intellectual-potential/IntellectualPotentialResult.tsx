import { useLocation } from "react-router-dom"
import { useAuth } from "../../../../hooks/useAuth"
import { useEffect, useState } from "react"
import { TestResultResponse } from "../../../../types/test.types"
import axios from "axios"
import { getBaseUrl } from "../../../../api/api"
import { calcIqTestResult, calcIqTestScore } from "../../../../services/tests/intellectual-potential/scoring"
import { usePupilData } from "../../../../hooks/usePupilData"
import toast from "react-hot-toast"
import { testApi } from "../../../../api/psychologicalTestApi"
import { formatDateRU } from "../../../../utils/data/format/formatDate"
import { Icon } from "../../../ui/icon/Icon"
import { formatTime } from "../../../../utils/data/format/formatTime"
import { ResultCard } from "../../results/result-card/ResultCard"
import { ResultMetadata } from "../../results/result-metadata/ResultMetadata"
import { TestResultLayout } from "../../results/test-result-layout/TestResultLayout"
import { StatusMessage } from "../../../ui/status-message/StatusMessage"

const iqTestPath = "public/iq_potential/data"

export const IntellectualPotentialResult = () => {
    const location = useLocation()
    const { getToken } = useAuth()
    const { pupilData, getBirthdayDate } = usePupilData()
    
    const [result, setResult] = useState<TestResultResponse>()
    const [loading, setLoading] = useState(true)
    const [allResults, setAllResults] = useState<TestResultResponse[]>()
    const [showHistory, setShowHistory] = useState(false)
    const [iqTableData, setIqTableData] = useState<any>(null)

    const isViewMode = location.state?.isViewMode || false


    useEffect(() => {
        console.log("Данные из location.state:", location.state)
    }, [location.state])

    // Таблица переводит число верных ответов в итоговый показатель для возрастной группы.
    useEffect(() => {
        const loadIqTable = async () => {
            try {
                const response = await axios.get(`${getBaseUrl()}/${iqTestPath}/iqData.json`)
                setIqTableData(response.data)
            } catch (err) {
                console.error(err)
                toast.error("Ошибка при загрузке данных")
            }
        }
        loadIqTable()
    }, [])

    // В истории уже есть рассчитанный показатель. При просмотре берём его из psychTest.
    useEffect(() => {
        if (!isViewMode) return
        
        const psychTest = location.state?.psychTest
        if (psychTest) {
            setResult(psychTest)
            setLoading(false)
        }
    }, [isViewMode, location.state?.psychTest])

    // Для новой попытки нужны ответы, дата рождения и таблица перевода баллов.
    useEffect(() => {
        if (isViewMode) return
        if (!pupilData) return
        if (!iqTableData) return
        
        const iqTasks = location.state?.tasks
        if (!iqTasks) {
            toast.error("Нет данных для расчета")
            setLoading(false)
            return
        }

        const calculateAndSave = async () => {
            try {
                // Сейчас проверяем год рождения. Например, для 2012 года условие ложно и берётся строка 16.
                const birthday = getBirthdayDate(pupilData)
                const age = birthday !== undefined && birthday.getFullYear() <= 16 
                    ? new Date().getFullYear() - birthday.getFullYear() 
                    : 16
                
                const testScore = calcIqTestScore(iqTasks)
                
                // Сначала выбираем строку возраста, затем столбец с числом верных ответов.
                const iqScore = iqTableData.iqTable[age]?.[testScore] || 0
                console.log(location.state)
                
                const resultData = {
                    completionTimeSeconds: location.state?.completionTimeSeconds || 0,
                    testTypeName: "Intellectual-Potential",
                    psychParams: [{ name: "iq_score", param: iqScore }]
                }

                const savedResult = await testApi.createTest(getToken(), resultData)
                setResult(savedResult)
                
            } catch (err) {
                console.error(err)
                toast.error("Ошибка при сохранении результатов")
            } finally {
                setLoading(false)
            }
        }

        calculateAndSave()
    }, [pupilData, iqTableData, isViewMode, location.state?.tasks])

    // Загружаем историю при первом раскрытии. Дальше используем данные, уже полученные для этой страницы.
    const loadTestResults = async () => {
        if (showHistory) {
            setShowHistory(false)
            return
        }
        
        if (allResults && !showHistory) {
            setShowHistory(true)
            return
        }
        
        try {
            const results = await testApi.getTestsByType(getToken(), "Intellectual-Potential")
            setAllResults(results)
            setShowHistory(true)
        } catch (err) {
            console.error(err)
            toast.error("Произошла ошибка при загрузке истории")
        }
    }

    if (loading || !result || !pupilData || !iqTableData) {
        return <StatusMessage message="Загрузка данных..." />
    }

    const score = result.psychParams[0].param
    const averageScore = allResults?.length 
        ? Math.round(allResults.reduce((total, res) => total + res.psychParams[0].param, 0) / allResults.length)
        : null

    return (
        <TestResultLayout title="Результаты теста интеллектуального потенциала">
            <ResultCard title="Ваш результат">
                <p>Балл с последнего прохождения: <b>{score}</b></p>
                
                {/* Среднее считается по истории попыток этого теста. */}
                <div className="history-content-wrapper">
                    <div className="detailed-title">
                        <p>Подробнее</p>
                        <button type="button" aria-label="История результатов" aria-expanded={showHistory} onClick={loadTestResults}>
                            <Icon name="chevron-down" className={`rotate-item ${showHistory ? "rotated" : ""}`} />
                        </button>
                    </div>

                    <div className={`history-content ${showHistory ? "visible" : ""}`}>
                        {showHistory && allResults && averageScore !== null && (
                            <p><b>Средний Балл: {averageScore}</b></p>
                        )}
                        {showHistory && allResults?.map((res, index) => (
                            <div key={index} className="history-card">
                                <p><b>{res.psychParams[0].param} Баллов</b></p>
                                <p>
                                    Время - {formatTime(Math.floor(res.completionTimeSeconds / 60))}:
                                    {formatTime(res.completionTimeSeconds % 60)} 
                                    Дата - {formatDateRU(res.createdAt)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </ResultCard>

            <ResultCard>
                <div className="detailed-title">
                    <h3>На заметку</h3>
                    <Icon name="question" />
                </div>
                <p>
                    Ваш интеллект не меняется день ото дня, а вот концентрация, утомляемость и эмоциональный фон — да. 
                    Этот тест фиксирует вашу текущую продуктивность. Низкий результат сегодня — это повод отдохнуть. 
                    Исследования подтверждают: многократное прохождение в разных состояниях дает более объективную картину, 
                    чем один замер.
                </p>
            </ResultCard>

            <div className="test-result-grid">
                <ResultCard>
                    <Icon name="moon" />
                    <p>
                        <b>Высыпайтесь</b> - даже легкое недосыпание снижает скорость обработки информации на 10–15% 
                        по данным исследований когнитивной психологии.
                    </p>
                </ResultCard>
                
                <ResultCard>
                    <Icon name="clock" />
                    <p>
                        <b>Выбирайте время</b> - пик умственной работоспособности у большинства людей приходится 
                        на первую половину дня, через 2–3 часа после пробуждения.
                    </p>
                </ResultCard>
                
                <ResultCard>
                    <Icon name="drop" />
                    <p>
                        <b>Следите за гидратацией и глюкозой</b> - мозг потребляет около 20% всей энергии организма; 
                        голод или обезвоживание напрямую влияют на концентрацию.
                    </p>
                </ResultCard>
                
                <ResultCard>
                    <Icon name="repeat" />
                    <p>
                        <b>Пробуйте снова</b> - повторное прохождение снижает тревожность и дает более точную картину 
                        ваших реальных способностей. Один замер — это не истина.
                    </p>
                </ResultCard>
            </div>

            <ResultMetadata 
                createdAt={result.createdAt}
                completionTimeSeconds={result.completionTimeSeconds}
            />
        </TestResultLayout>
    )
}
