import { useLayoutEffect, useState } from "react"

export function useCountdown(seconds: number) {
    const duration = Number.isFinite(seconds) ? Math.max(0, Math.ceil(seconds)) : 0
    const [remaining, setRemaining] = useState(duration)

    useLayoutEffect(() => {
        setRemaining(duration)
        if (!duration) return

        // После возврата из фоновой вкладки учитываем всё прошедшее время.
        const end = Date.now() + duration * 1000
        let timeout: number
        function tick() {
            const ms = end - Date.now()
            const left = Math.max(0, Math.ceil(ms / 1000))
            setRemaining(left)
            if (left > 0) timeout = window.setTimeout(tick, ms - (left - 1) * 1000)
        }

        timeout = window.setTimeout(tick, 1000)
        return () => window.clearTimeout(timeout)
    }, [duration])

    return remaining
}
