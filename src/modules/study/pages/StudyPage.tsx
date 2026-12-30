import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { useAuth } from "../../../app/providers/AuthProvider"
import { ActionButton } from "../../../shared/ui/ActionButton/ActionButton"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { pupilApi } from "../../pupils/api/pupilApi"
import { pupilSubjectsApi } from "../api/pupilSubjectsApi"
import { SubjectsPanel } from "../components/SubjectsPanel/SubjectsPanel"
import { buildSubjects, toPayload, type StudySubject } from "../model/subjects"
import type { PupilSubject } from "../types/pupilSubject.types"

/** Загружает предметы и хранит черновики до общего сохранения, в том числе при смене предмета. */
export function StudyPage() {
    const { getToken } = useAuth()
    const token = getToken()
    const [items, setItems] = useState<StudySubject[]>([])
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
    const [attempt, setAttempt] = useState(0)
    const [saving, setSaving] = useState(false)

    // Загружаем предметы при открытии страницы, смене токена и каждой повторной попытке.
    useEffect(() => {
        let current = true
        setStatus("loading")
        if (!token) {
            setStatus("error")
            return
        }
        // Учитываем результат или ошибку только для текущего запроса.
        pupilSubjectsApi.getPupilSubjects(token).then(saved => {
            if (!current) return
            setItems(buildSubjects(saved ?? []))
            setStatus("ready")
        }).catch(() => {
            if (current) setStatus("error")
        })
        // При уходе со страницы или перезапуске эффекта игнорируем запоздалый ответ.
        return () => { current = false }
    }, [token, attempt])

    /** Обновляет данные одного предмета по его позиции в сгруппированном списке. */
    function update(index: number, data: PupilSubject) {
        setItems(previous => previous.map((item, i) => i === index ? { ...item, data } : item))
    }

    /** Проверяет наличие профиля и сохраняет все предметы одним запросом. При ошибке черновики остаются в форме. */
    async function save() {
        if (saving || status !== "ready") return
        setSaving(true)
        try {
            const { pupilDTO } = await pupilApi.getPupilData(token)
            if (!pupilDTO?.id) {
                toast.error("Сначала заполни профиль")
                return
            }
            await pupilSubjectsApi.addGradesToPupil(toPayload(items), token)
            toast.success("Оценки и ответы сохранены")
        } catch {
            toast.error("Не удалось сохранить ответы. Попробуй ещё раз.")
        } finally {
            setSaving(false)
        }
    }

    if (status === "loading") {
        return <StatusMessage variant="loading" title="Загружаем предметы" message="Подожди немного…" />
    }
    if (status === "error") {
        return (
            <div className="pv-study-error" role="alert">
                <h2>Не удалось загрузить предметы</h2>
                {/* Изменение счётчика повторно запускает загрузку с текущим токеном. */}
                <ActionButton icon="retry" onClick={() => setAttempt(n => n + 1)}>Повторить</ActionButton>
            </div>
        )
    }

    if (!items.length) {
        return <StatusMessage variant="empty" title="Пока нет предметов"
            message="Когда появятся предметы, здесь можно будет указать оценки и планы." />
    }

    return <SubjectsPanel items={items} onChange={update} onSave={save} saving={saving} />
}