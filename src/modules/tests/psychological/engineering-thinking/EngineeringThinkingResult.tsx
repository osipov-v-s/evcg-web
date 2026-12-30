import type { Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import { useAuth } from "../../../../hooks/useAuth"
import { pupilApi } from "../../../../api/pupilApi"
import { useTestResult } from "../../../../hooks/useTestResult"
import { ResultCard } from "../../results/result-card/ResultCard"
import { StatusMessage } from "../../../ui/status-message/StatusMessage"
import { EngineerLevels, Level } from "../../../../types/tests/engineering-thinking/types"
import engineerLevelsData from "../../../../assets/data/tests/engineering-thinking/levels.json"
import { useEffect, useState } from "react"
import { ResultMetadata } from "../../results/result-metadata/ResultMetadata"
import { TestResultLayout } from "../../results/test-result-layout/TestResultLayout"

export const EngineeringThinkingResult = () => {
    const {getToken} = useAuth()
    const engineerLevels = engineerLevelsData as EngineerLevels[]
    const [level, setLevel] = useState<Level>()
    const {result, loading} = useTestResult({
        testType: "Engineering-Thinking",
        extractInputData: (state) => state?.tasks,
        calculateResult: (tasks: Task[], time) => ({
            completionTimeSeconds: time || 0,
            testTypeName: "Engineering-Thinking",
            psychParams: [{
                name: "engineering_thinking_level",
                param: tasks.reduce((score, t) => t.answer === t.userAnswer ? score + 1 : score, 0)
            }]
        })
    })
    // Сохраняем число верных ответов. Для пояснения подбираем диапазон баллов по полу из профиля.
    // В levels.json обе таблицы помечены «18+», возраст в этом поиске не учитывается.
    useEffect(() => {
        const getEngineerLevel = async () => {
            if (!result) return
            
            const score = result.psychParams[0].param
            try {
                const pupil = await pupilApi.getPupilData(getToken())
                if (!pupil) return
                
                const foundLevel = engineerLevels
                    .find(engineer => engineer.gender === pupil.pupilDTO.gender)
                    ?.levels.find(level => score >= level.min && score <= level.max)
                    
                setLevel(foundLevel)
            } catch (error) {
                console.error("Failed to fetch pupil data:", error)
            }
        }
        
        getEngineerLevel()
    }, [result, getToken, engineerLevels])
    if (loading || !result) return <StatusMessage />
    const score = result.psychParams[0].param

     return (
        <TestResultLayout title="Результаты теста инженерного мышления">
            <ResultCard title="Ваш результат" highlight={true}>
                <p><strong>Уровень инженерного мышления:</strong> {score} из 70 баллов</p>
                {level && (
                    <>
                        <p><strong>Описание:</strong> {level.description}</p>
                        <p><strong>Технические способности:</strong> {level.techCapabilities}</p>
                    </>
                )}
            </ResultCard>
            
            <ResultCard title="Справочная информация">
                <h4>Юноши (старше 18 лет)</h4>
                <div className="gender-card">Меньше 26 - Очень низкий</div>
                <div className="gender-card">27 - 32 - Низкий</div>
                <div className="gender-card">33 - 38 - Средний</div>
                <div className="gender-card">39 - 47 - Высокий</div>
                <div className="gender-card">Больше 48 - Очень высокий</div>
                
                <h4>Девушки (старше 18 лет)</h4>
                <div className="gender-card">Меньше 17 - Очень низкий</div>
                <div className="gender-card">18 - 22 - Низкий</div>
                <div className="gender-card">23 - 27 - Средний</div>
                <div className="gender-card">28 - 34 - Высокий</div>
                <div className="gender-card">Больше 35 - Очень высокий</div>
            </ResultCard>
            
            <ResultMetadata 
                createdAt={result.createdAt}
                completionTimeSeconds={result.completionTimeSeconds}
            />
        </TestResultLayout>
    )
}
