import { useState } from "react"
import { ActionButton } from "../../shared/ui/ActionButton/ActionButton"
import { Icon } from "../../shared/ui/Icon/Icon"
import "./CookieNotice.css"

const STORAGE_KEY = "profivector.cookieNoticeDismissed"

function isDismissed() {
    try {
        return localStorage.getItem(STORAGE_KEY) === "true"
    } catch {
        return false
    }
}

export function CookieNotice() {
    const [dismissed, setDismissed] = useState(isDismissed)

    function dismiss() {
        setDismissed(true)
        try {
            localStorage.setItem(STORAGE_KEY, "true")
        } catch {
            // Если хранилище недоступно, скрываем окно до перезагрузки.
        }
    }

    if (dismissed) return null

    return (
        <aside className="cookie-notice" aria-labelledby="cookie-notice-title">
            <h2 id="cookie-notice-title">
                <Icon name="cookie" />
                Мы используем файлы cookie
            </h2>
            <p>Так тебе не нужно входить в аккаунт на каждой странице.</p>
            <div className="cookie-notice-actions">
                <a href="/documents/privacy-policy.pdf" type="application/pdf" target="_blank" rel="noopener noreferrer">
                    Политика конфиденциальности
                    <span className="sr-only"> (PDF, откроется в новой вкладке)</span>
                </a>
                <ActionButton size="sm" onClick={dismiss}>Понятно</ActionButton>
            </div>
        </aside>
    )
}
