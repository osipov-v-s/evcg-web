import { useLayoutEffect, useState } from "react"
import { ActionButton } from "../../shared/ui/ActionButton/ActionButton"
import "./ThemeToggle.css"

type Theme = "light" | "dark"
const STORAGE_KEY = "profivector.theme"

function readTheme(): Theme {
    try {
        return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light"
    } catch {
        return "light"
    }
}

export function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(readTheme)
    const isDark = theme === "dark"

    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme
    }, [theme])

    function toggleTheme() {
        const nextTheme = isDark ? "light" : "dark"
        setTheme(nextTheme)
        try {
            localStorage.setItem(STORAGE_KEY, nextTheme)
        } catch {
            // Если браузер запретил хранение, тема действует до перезагрузки.
        }
    }

    return (
        <ActionButton
            size="sm"
            tone="surface"
            textColor="var(--blue)"
            hoverColor="var(--light)"
            iconOnly
            icon={isDark ? "sun" : "moon"}
            className="theme-toggle"
            aria-label="Тёмная тема"
            aria-pressed={isDark}
            title={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
            onClick={toggleTheme} />
    )
}
