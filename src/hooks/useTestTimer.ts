import { useCallback, useEffect, useRef, useState } from "react"
import { formatTime } from "../utils/data/format/formatTime"

// В фоновой вкладке интервалы замедляются. Источник времени — момент старта.
export function useTestTimer(initialSeconds: number, countdown = true) {
    const limit = countdown ? initialSeconds : 0
    const [active, setActive] = useState(false)
    const start = useCallback(() => setActive(true), [])
    const started = useRef<number | null>(null)
    const [elapsed, setElapsed] = useState(0)

    const readElapsed = useCallback(() => {
        const passed = started.current === null ? 0 : Math.max(0, Math.floor((Date.now() - started.current) / 1000))
        return limit ? Math.min(limit, passed) : passed
    }, [limit])

    useEffect(() => {
        if (!active) return
        started.current ??= Date.now()
        const tick = () => setElapsed(readElapsed())
        const id = window.setInterval(tick, 1000)
        document.addEventListener("visibilitychange", tick)
        return () => {
            window.clearInterval(id)
            document.removeEventListener("visibilitychange", tick)
        }
    }, [active, readElapsed])

    // Для обратного отсчёта показываем остаток. При завершении TestRunner читает затраченное время через readElapsed.
    const seconds = limit ? limit - elapsed : elapsed
    const minutes = Math.floor(seconds / 60)
    const remaningSeconds = seconds % 60
    const label = formatTime(minutes) + ":" + formatTime(remaningSeconds)
    return { start, seconds, minutes, remaningSeconds, label, readElapsed, expired: limit > 0 && seconds === 0 }
}
