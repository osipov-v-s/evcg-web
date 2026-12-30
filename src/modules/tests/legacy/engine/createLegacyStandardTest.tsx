import { useNavigate } from "react-router-dom"
import { SingleChoiceQuestion, Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import { useEffect, useState } from "react"
import { useTestTimer } from "../../../../hooks/useTestTimer"
import { formatTime } from "../../../../utils/data/format/formatTime"

// Прежняя конфигурация одного теста. Текущие методики используют src/modules/tests/engine/createStandardTest.tsx и TestRunner.
interface LegacyStandardTestConfig {
    fetchData: () => Promise<Task[]>
    resultPath: string
    stateKey: string
    hasTimer?: boolean
    initialSeconds?: number //Если это значение есть, значит таймер идет назад
    autoStartTimer?: boolean
    autoNavigateOnTimeout?: boolean
    pickerStyle?: 'squeezed' | 'extended'
    optionStyle?: 'column' | 'row'
}

export const createLegacyStandardTest = (config: LegacyStandardTestConfig) => {
    return () => {
        const navigate = useNavigate()
        const [tasks, setTasks] = useState<Task[]>()
        const timer = useTestTimer(config.initialSeconds || 0, config.initialSeconds ? true : false)

        useEffect(() => {
            config.fetchData().then(setTasks)
        }, [])

        useEffect(() => {
            if (tasks && config.autoStartTimer !== false)
                timer.start()
        }, [tasks])

        useEffect(() => {
            if (config.autoNavigateOnTimeout && timer.seconds === 0 && tasks)
                handleComplete()
        }, [timer.seconds])

        const handleComplete = () => {
            const completionTime = config.initialSeconds ?
                config.initialSeconds - timer.seconds :
                timer.seconds
            navigate(config.resultPath, {
                state: {
                    [config.stateKey]: tasks,
                    completionTimeSeconds: completionTime
                }
            })
        }

        if (!tasks) return <p>загрузка ...</p>

        return (
            <div className="actual-test-wrapper">
                {config.hasTimer !== false && (
                    <div className="float-timer">
                        {formatTime(timer.minutes)}:{formatTime(timer.remaningSeconds)}
                    </div>
                )}

                <SingleChoiceQuestion
                    tasks={tasks}
                    setTasks={setTasks}
                    navigateToResults={handleComplete}
                    layout={config.optionStyle === 'row' ? 'range' : 'pair'}
                    countdown={!!config.initialSeconds}
                />
            </div>
        )
    }
}
