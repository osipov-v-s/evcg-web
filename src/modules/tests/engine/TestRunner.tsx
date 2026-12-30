import { useCallback, useEffect, useRef, useState } from "react"
import { StatusMessage } from "../../ui/status-message/StatusMessage"
import type { TestSource } from "../../../types/tests/baseTest"
import { useTestTimer } from "../../../hooks/useTestTimer"

interface RunnerProps<T> {
    source: TestSource<T>
    onFinish: (tasks: T[], seconds: number) => void
}

// Одна попытка или одна часть VR. Храним ответы до перехода, а расчёт и отправку выполняет страница результата.
export function TestRunner<T>({ source, onFinish }: RunnerProps<T>) {
    const { Component, fetchData, initialSeconds, autoStartTimer, autoNavigationOnTimeout, hasTimer, ...settings } = source
    const [tasks, setTasks] = useState<T[]>()
    const [error, setError] = useState<"missing" | "failed">()
    const [attempt, setAttempt] = useState(0)
    // Щелчок по кнопке и истечение времени могут совпасть. Повторный переход из той же попытки исключаем.
    const finished = useRef(false)
    const { start, label, readElapsed, expired } = useTestTimer(initialSeconds ?? 0, !!initialSeconds)

    useEffect(() => {
        // Запоздавший ответ после смены формы или ухода со страницы не должен запустить таймер.
        let active = true
        setError(undefined)
        fetchData().then(data => {
            if (!active) return
            if (!data?.length) return setError("failed")
            setTasks(data)
            if (autoStartTimer !== false) start()
        }).catch(reason => {
            if (active) setError(reason?.message === "VR_TEST_NOT_FOUND" ? "missing" : "failed")
        })
        return () => { active = false }
    }, [fetchData, attempt, autoStartTimer, start])

    const complete = useCallback((answers = tasks) => {
        if (!answers || finished.current) return
        finished.current = true
        const elapsed = readElapsed()
        // Не принимаем ответ после истечения времени, даже до ближайшего тика.
        const late = autoNavigationOnTimeout && initialSeconds && elapsed >= initialSeconds
        onFinish(late && tasks ? tasks : answers, elapsed)
    }, [tasks, readElapsed, autoNavigationOnTimeout, initialSeconds, onFinish])

    useEffect(() => {
        if (autoNavigationOnTimeout && expired) complete()
    }, [expired, autoNavigationOnTimeout, complete])

    if (error === "missing") return <StatusMessage variant="empty" title="Тест ещё не готов"
        message="Для этой профессии пока нет заданий. Попробуй позже." />
    if (error) return <StatusMessage variant="error" title="Не удалось загрузить задания"
        message="Попробуй ещё раз. Время теста пока не идёт."
        actionText="Повторить" onAction={() => setAttempt(n => n + 1)} />
    if (!tasks) return <StatusMessage variant="loading" title="Загружаем задания…" message="Время теста пока не идёт." />

    return (
        <Component
            {...settings}
            tasks={tasks}
            setTasks={answers => {
                if (autoNavigationOnTimeout && initialSeconds && readElapsed() >= initialSeconds) complete()
                else setTasks(answers)
            }}
            navigateToResults={complete}
            countdown={!!initialSeconds}
            timerString={hasTimer !== false ? label : undefined}
        />
    )
}
