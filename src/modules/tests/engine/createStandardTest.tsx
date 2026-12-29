import { useNavigate } from "react-router-dom"
import { useCallback, useEffect, useRef, useState } from "react"
import { useTestTimer } from "./useTestTimer"
import { formatTime } from "../lib/formatTime"

interface StandardTestConfig<T> {
    fetchData: () => Promise<T[]>
    resultPath: string
    stateKey: string
    Component: React.ComponentType<any>
    componentProps?: any
    description?: string
    hasTimer?: boolean
    initialSeconds?: number
    autoStartTimer?: boolean
    autoNavigationOnTimeout?: boolean
    pickerStyle?: "squeezed" | "extended"
    optionStyle?: "column" | "row"
    hideSkipButton?: boolean
}

export const createStandardTest = <T,>(config: StandardTestConfig<T>) => {
    return () => {
        const navigate = useNavigate()
        const [tasks, setTasks] = useState<T[]>()
        const isCountdown = Boolean(config.initialSeconds)
        const timer = useTestTimer(config.initialSeconds || 0, isCountdown)
        const isTimerStarted = useRef(false)

        const handleComplete = useCallback(() => {
            const completionTime = config.initialSeconds
                ? config.initialSeconds - timer.seconds
                : timer.seconds

            navigate(config.resultPath, {
                state: {
                    [config.stateKey]: tasks,
                    completionTimeSeconds: completionTime,
                }
            })
        }, [navigate, tasks, timer.seconds, config.initialSeconds, config.stateKey, config.resultPath])

        useEffect(() => {
            let isMounted = true
            config.fetchData().then((data) => {
                if (isMounted) setTasks(data)
            })

            return () => { isMounted = false }
        }, [])

        useEffect(() => {
            if (tasks && config.autoStartTimer !== false && !isTimerStarted.current) {
                timer.start()
                isTimerStarted.current = true
            }
        }, [tasks])

        useEffect(() => {
            if (
                config.autoNavigationOnTimeout &&
                timer.seconds === 0 &&
                tasks &&
                isTimerStarted.current &&
                isCountdown
            ) {
                handleComplete()
            }

        }, [timer.seconds, tasks, handleComplete, config.autoNavigationOnTimeout, isCountdown])

        const timerString = `${formatTime(timer.minutes)} : ${formatTime(timer.remaningSeconds)}`

        if (!tasks) return <p>Загрузка...</p>

        return (
            <config.Component
                {...config.componentProps}
                tasks={tasks}
                setTasks={setTasks}
                navigateToResults={handleComplete}
                description={config.description}
                pickerStyleType={config.pickerStyle}
                optionStyleType={config.optionStyle}
                hideSkipButton={config.hideSkipButton}
                timerString={config.hasTimer !== false ? timerString : undefined} />
        )
    }
}