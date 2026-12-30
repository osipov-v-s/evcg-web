import { useEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "./useAuth"
import type { TestResultResponse } from "../types/test.types"

interface SavedAttempt {
    psychTest?: TestResultResponse
    saveWarning?: string
}

// Одна отправка на переход из задания, в том числе при повторном запуске эффекта в StrictMode.
// После записи заменяем ответы в истории браузера состоянием просмотра.
export function useTestResult(save: ((token: string) => Promise<SavedAttempt>) | null) {
    const { getToken } = useAuth()
    const { key, pathname, state } = useLocation()
    const navigate = useNavigate()
    const pending = useRef<{ key: string, request: Promise<SavedAttempt> } | null>(null)
    const [failed, setFailed] = useState<string>()
    const submitting = !!save && !state?.isViewMode

    useEffect(() => {
        if (!save || !submitting) return
        let active = true
        if (pending.current?.key !== key) {
            pending.current = { key, request: save(getToken()) }
        }
        pending.current.request.then(result => {
            if (active) navigate(pathname, { replace: true, state: { isViewMode: true, ...result } })
        }).catch(() => {
            if (active) setFailed(key)
        })
        return () => { active = false }
    }, [key, pathname, submitting, save, navigate, getToken])

    return !submitting ? "ready" : failed === key ? "error" : "saving"
}
