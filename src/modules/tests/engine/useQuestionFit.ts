import { useLayoutEffect, useRef } from "react"

// Измеряем карточку после переноса строк, а не по числу символов.
export function useQuestionFit(index: number, grid: boolean, closeGuide: () => void) {
    const sessionRef = useRef<HTMLDivElement>(null)
    useLayoutEffect(() => {
        const session = sessionRef.current!
        const sheet = session.querySelector<HTMLElement>(".ts-sheet")!
        const hint = session.querySelector<HTMLElement>(".ts-hint")!
        const choices = session.querySelector<HTMLElement>("#ts-choices")!
        const target = grid ? sheet : session
        const modes = grid ? ["normal", "compact", "dense", "minimal"] : ["normal", "compact", "dense", "small"]
        const style = getComputedStyle(session)
        function fit() {
            const space = session.getBoundingClientRect().height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
            if (space <= 0) return
            // Новое задание может быть короче предыдущего. Начинаем с обычного размера текста.
            sheet.style.removeProperty("--text-size")
            for (const mode of modes) {
                target.dataset.fit = mode
                const task = sheet.getBoundingClientRect()
                const note = hint.getBoundingClientRect()
                // Для подсказки под заданием складываем высоты. В двух колонках достаточно высоты большей карточки.
                const height = note.height && note.left === task.left
                    ? task.height + note.height + parseFloat(style.rowGap)
                    : Math.max(task.height, note.height)
                if (height <= space + 0.5) break
            }
            if (grid && sheet.getBoundingClientRect().height > space) {
                let font = parseFloat(getComputedStyle(choices).fontSize)
                while (font > 9 && sheet.getBoundingClientRect().height > space) {
                    font -= 0.25
                    sheet.style.setProperty("--text-size", font + "px")
                }
            }
            if (hint.offsetWidth) closeGuide()
        }

        fit()
        const observer = new ResizeObserver(fit)
        observer.observe(session)
        session.addEventListener("load", fit, true)
        document.fonts.addEventListener("loadingdone", fit)
        return () => {
            observer.disconnect()
            session.removeEventListener("load", fit, true)
            document.fonts.removeEventListener("loadingdone", fit)
        }
    }, [index, grid, closeGuide])
    return sessionRef
}
