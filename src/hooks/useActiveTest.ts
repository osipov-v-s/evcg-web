import { useContext, useEffect, useLayoutEffect } from "react"
import { ActiveTestContext, type ActiveTest } from "../store/contexts/ActiveTestContext"

// Интро, выбор формы и результаты остаются в обычной раскладке.
export function useActiveTest({ title, compact, dirty }: ActiveTest) {
    const setTest = useContext(ActiveTestContext)
    useLayoutEffect(() => {
        setTest({ title, compact, dirty })
        return () => setTest(null)
    }, [setTest, title, compact, dirty])

    useEffect(() => {
        if (!dirty) return
        const warn = (event: BeforeUnloadEvent) => {
            event.preventDefault()
            event.returnValue = true
        }
        window.addEventListener("beforeunload", warn)
        return () => window.removeEventListener("beforeunload", warn)
    }, [dirty])
}
