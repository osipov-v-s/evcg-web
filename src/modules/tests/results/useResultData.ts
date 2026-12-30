import { useEffect, useState } from "react"

// При смене вкладки ответ предыдущего запроса не должен подменять текущую работу.
export function useResultData<T>(load: () => Promise<T>) {
    const [attempt, setAttempt] = useState(0)
    const [request, setRequest] = useState<{ load: typeof load, attempt: number, data?: T }>()
    useEffect(() => {
        let active = true
        load().then(data => {
            if (active) setRequest({ load, attempt, data })
        }).catch(() => {
            if (active) setRequest({ load, attempt })
        })
        return () => { active = false }
    }, [load, attempt])

    const current = request && request.load === load && request.attempt === attempt ? request : undefined
    return {
        data: current?.data,
        loading: !current,
        failed: !!current && current.data === undefined,
        retry: () => setAttempt(n => n + 1),
    }
}
