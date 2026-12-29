import { type FormEvent, useEffect, useState } from "react"
import toast from "react-hot-toast"
import api from "../../../shared/api/api"
import { getApiErrorMessage } from "../../../shared/api/error"
import type { ExportFormat } from "../../../shared/lib/export/exportData"
import { exportWorkbook } from "../../../shared/lib/export/exportWorkbook"
import type { TestResultResponse } from "../../../shared/types/test.types"
import { ActionButton } from "../../../shared/ui/ActionButton/ActionButton"
import { DropdownField } from "../../../shared/ui/DropdownField/DropdownField"
import { InputField } from "../../../shared/ui/InputField/InputField"
import { PageHeader } from "../../../shared/ui/PageHeader/PageHeader"
import type { PupilSubject } from "../../study/types/pupilSubject.types"
import type { VRTest } from "../../tests/types/vrTest.types"
import { type Profile, transformProfile } from "../lib/transformProfile"
import { transformPsychTests } from "../lib/transformPsychTests"
import { transformSubjects } from "../lib/transformSubjects"
import { transformVrTests } from "../lib/transformVrTests"
import "../styles/forms.css"

export function ResultsByAccountPage() {
    const [login, setLogin] = useState("")
    const [format, setFormat] = useState<ExportFormat>("xlsx")
    const [profile, setProfile] = useState<Profile | null>(null)
    const [lookupError, setLookupError] = useState("")
    const [exporting, setExporting] = useState(false)

    useEffect(() => {
        const query = login.trim()
        if (!query) return

        const controller = new AbortController()
        const { signal } = controller
        const timer = setTimeout(async () => {
            try {
                const { data } = await api.get<Profile>(`/api/account/profile/${encodeURIComponent(query)}`, { signal })
                if (signal.aborted) return
                if (!data?.login || data.accountId == null) {
                    setLookupError("Профиль не найден. Проверьте логин.")
                    return
                }
                setProfile(data)
            } catch (error) {
                if (!signal.aborted) setLookupError(getApiErrorMessage(error, "Не удалось найти профиль. Проверьте логин."))
            }
        }, 1500)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [login])

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        if (!profile || exporting) return

        setExporting(true)
        try {
            const [psychTests, subjects, vrTests] = await Promise.all([
                api.get<TestResultResponse[]>(`/api/psych-tests/${profile.accountId}`),
                api.get<PupilSubject[]>(`/api/pupil-subjects/${profile.accountId}`),
                api.get<VRTest[]>(`/api/vr-tests/${profile.accountId}`),
            ])
            const filename = `${profile.login.slice(0, 10)}_${profile.accountId}`
            exportWorkbook([
                { name: "Профиль", rows: transformProfile(profile) },
                { name: "Оценки", rows: transformSubjects(Array.isArray(subjects.data) ? subjects.data : []) },
                { name: "Психологические тесты", rows: transformPsychTests(Array.isArray(psychTests.data) ? psychTests.data : []) },
                { name: "VR тесты", rows: transformVrTests(Array.isArray(vrTests.data) ? vrTests.data : []) },
            ], format, filename)
            toast.success("Файл сформирован")
        } catch (error) {
            toast.error(getApiErrorMessage(error, "Не удалось подготовить выгрузку"))
        } finally {
            setExporting(false)
        }
    }

    return <div className="admin-entity-page">
        <PageHeader description="Выгрузите профиль, оценки, результаты психологических и VR-тестов одного пользователя в одном файле." />
        <form className="entity-form export-form" onSubmit={handleSubmit}>
            <InputField
                label="Логин"
                required
                autoComplete="off"
                disabled={exporting}
                value={login}
                onChange={event => {
                    // Пока ищем новый логин, выгрузка предыдущего аккаунта недоступна.
                    setProfile(null)
                    setLookupError("")
                    setLogin(event.target.value)
                }}
                hint={profile ? `Найден аккаунт ${profile.login}` : login.trim() && "Ищем аккаунт…"}
                error={lookupError}
            />
            <DropdownField<ExportFormat>
                label="Формат"
                value={format}
                onChange={setFormat}
                disabled={exporting}
                options={[{ value: "xlsx", label: "XLSX (Excel)" }, { value: "json", label: "JSON" }]}
            />
            <ActionButton type="submit" icon="download" disabled={!profile} isLoading={exporting} loadingText="Готовим файл…">
                Выгрузить
            </ActionButton>
        </form>
    </div>
}
