import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { useTestTimer } from "./useTestTimer"
import { TestFormSelector } from "../components/TestFormSelector/TestFormSelector"
import { formatTime } from "../lib/formatTime"

interface FormSelectionTestConfig<T> {
    forms: Array<{ id: string; label: string; data: T[] }>
    fetchFormData?: (formId: string) => Promise<T[]>
    resultPath: string
    stateKey: string
    stateKeyForm: string
    Component: React.ComponentType<any>
    componentProps?: any
    description?: string
    hasTimer?: boolean
    initialSeconds?: number
    autoStartTimer?: boolean
    autoNavigationOnTimeout?: boolean
    pickerStyle?: "squeezed" | "extended"
    optionStyle?: "column" | "row"
}

export const createFormSelectionTest = <T,>(config: FormSelectionTestConfig<T>) => {
    return () => {
        const navigate = useNavigate()
        const { state: launchState } = useLocation()
        const [selectedForm, setSelectedForm] = useState(() =>
            config.forms.find(form => form.id === launchState?.testFormId)
        )
        const [loadError, setLoadError] = useState(false)
        const [attempt, setAttempt] = useState(0)
        const [tasks, setTasks] = useState<T[]>()
        const isCountdown = Boolean(config.initialSeconds)
        const timer = useTestTimer(config.initialSeconds || 0, isCountdown)
        const isTimerStarted = useRef(false)
        const [finishRequested, setFinishRequested] = useState(false)

        useEffect(() => {
            if (!selectedForm) return
            if (!config.fetchFormData) {
                setTasks(selectedForm.data)
                return
            }

            let active = true
            setLoadError(false)
            config.fetchFormData(selectedForm.id).then(data => {
                if (!active) return
                if (data.length) setTasks(data)
                else setLoadError(true)
            }).catch(() => {
                if (active) setLoadError(true)
            })
            return () => { active = false }
        }, [selectedForm, attempt])

        useEffect(() => {
            if (tasks && tasks.length > 0 && config.hasTimer !== false && !isTimerStarted.current) {
                timer.start()
                isTimerStarted.current = true
            }

        }, [tasks, config.hasTimer])

        // В «Темпераменте» последний ответ и завершение приходят одним нажатием.
        // Собираем результат после обновления tasks, чтобы учесть этот ответ.
        useEffect(() => {
            const timedOut = config.autoNavigationOnTimeout && isCountdown
                && isTimerStarted.current && timer.seconds === 0
            if (!tasks || !selectedForm || (!finishRequested && !timedOut)) return

            navigate(config.resultPath, {
                state: {
                    [config.stateKey]: tasks,
                    [config.stateKeyForm]: selectedForm.id,
                    completionTimeSeconds: config.initialSeconds
                        ? config.initialSeconds - timer.seconds
                        : timer.seconds,
                },
            })
        }, [finishRequested, isCountdown, navigate, selectedForm, tasks, timer.seconds])

        const timerString = `${formatTime(timer.minutes)} : ${formatTime(timer.remaningSeconds)}`

        if (!selectedForm) {
            return (
                <TestFormSelector
                    forms={config.forms}
                    onSelect={id => setSelectedForm(config.forms.find(form => form.id === id))}
                />
            )
        }

        if (loadError) {
            return (
                <StatusMessage
                    variant="error"
                    title="Не удалось загрузить задания"
                    message="Попробуй ещё раз. Время теста пока не идёт."
                    actionText="Повторить"
                    onAction={() => setAttempt(value => value + 1)}
                />
            )
        }

        if (!tasks) return <p>Загружаем задания…</p>

        return (
            <config.Component
                {...config.componentProps}
                tasks={tasks}
                setTasks={setTasks}
                navigateToResults={() => setFinishRequested(true)}
                description={config.description}
                pickerStyleType={config.pickerStyle}
                optionStyleType={config.optionStyle}
                timerString={config.hasTimer !== false ? timerString : undefined} />
        )
    }
}
