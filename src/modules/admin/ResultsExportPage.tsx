import { DatePicker } from "../ui/date-picker/DatePicker"
import { FormEvent, useState } from "react"
import { Icon } from "../ui/icon/Icon"
import toast from "react-hot-toast"
import { testApi } from "../../api/psychologicalTestApi"
import { useAuth } from "../../hooks/useAuth"
import { getApiErrorMessage } from "../../api/error"
import { PageHeader } from "../ui/page-header/PageHeader"
import "./styles/forms.css"
import { getShortDate } from "../../utils/data/format/formatDate"
import { vrTestApi } from "../../api/vrTestApi"
import { Button } from "../ui/button/Button"
import { monthAgo, today } from "../../utils/data/export/exportPeriod"
import { exportData, type ExportFormat } from "../../utils/data/export/exportData"
import { transformAccountsData } from "../../utils/data/export/transformAccountData"
import { transformVrTests } from "../../utils/data/export/transformVrTests"
import { AccountsTests } from "../../types/account.types"
import { VRTest } from "../../types/vrTest.types"

type UserType = "Pupil" | "Specialist" | "all"
type TestType = "vrTests" | "psychTests"
const donwloadApis: Record<TestType, any> = {
    "psychTests": {"api": testApi.getCompletedTestsByDates, "converter": transformAccountsData},
    "vrTests": {"api": vrTestApi.getCompletedVRTestsBetweenDates, "converter": transformVrTests}
}
export const ResultsExportPage = () => {
    const {getToken} = useAuth()
    const [settings, setSettings] = useState({type: "Pupil" as UserType, startDate: monthAgo, endDate: today, format: "xlsx" as ExportFormat})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [testType, setTestType] = useState<TestType>("psychTests")
    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        if (isSubmitting) return
        if (settings.startDate > settings.endDate) {
            toast.error("Дата начала должна быть раньше даты окончания")
            return
        }
        try {
            setIsSubmitting(true)
            //apply different requrest
            const tests = await donwloadApis[testType].api(getToken(), settings.type, `${settings.startDate}T00:00:00`, `${settings.endDate}T23:59:59`)
            //const tests = await testApi.getCompletedTestsByDates(
            //    getToken(), settings.type, `${settings.startDate}T00:00:00`, `${settings.endDate}T23:59:59`)
            if (tests.length === 0) {
                toast.error("За выбранный период результатов нет")
                return
            }
            const filename = `tests_${settings.type.toLowerCase()}_${getShortDate(settings.startDate)}_${getShortDate(settings.endDate)}`
            exportData(tests, settings.format, filename, donwloadApis[testType].converter)

            //if (settings.format === "xlsx") exportToExcel(tests, filename)
            //else exportToJson(tests, filename)
            toast.success("Файл подготовлен")
        } catch (error) {
            console.log(error)
            toast.error(getApiErrorMessage(error, "Не удалось подготовить выгрузку"))
        } finally {
            setIsSubmitting(false)
        }
    }

    return <div className="admin-entity-page">
        <div>
            <Button 
                style={{borderTopRightRadius: 0, borderBottomRightRadius: 0}}
                variant={testType === "psychTests" ? "primary" : "tertiary"} 
                onClick={() => setTestType("psychTests")}>Психологические тесты</Button>
            <Button 
                style={{borderTopLeftRadius: 0, borderBottomLeftRadius: 0}}
                variant={testType === "vrTests" ? "primary" : "tertiary"} 
                onClick={() => setTestType("vrTests")}>VR тесты</Button>
        </div>
        <PageHeader description="Экспорт различных тестов в JSON или XLSX с данными, по выбранному типу пользователя." />
        <form className="entity-form export-form" onSubmit={handleSubmit}>
            <label>Пользователи<select value={settings.type} onChange={e => setSettings({...settings, type: e.target.value as UserType})}>
                <option value="Pupil">Ученики</option><option value="Specialist">Специалисты</option><option value="all">Все</option>
            </select></label>
            <DatePicker label="Начало периода" name="startDate" required size="sm"
                disabled={isSubmitting} value={settings.startDate} max={settings.endDate || undefined}
                onChange={startDate => setSettings(prev => ({ ...prev, startDate }))} />
            <DatePicker label="Конец периода" name="endDate" required size="sm"
                disabled={isSubmitting} value={settings.endDate} min={settings.startDate || undefined}
                onChange={endDate => setSettings(prev => ({ ...prev, endDate }))} />
            <label>Формат<select value={settings.format} onChange={e => setSettings({...settings, format: e.target.value as ExportFormat})}><option value="xlsx">XLSX</option><option value="json">JSON</option></select></label>
            <button className="primary-action" type="submit" disabled={isSubmitting}><Icon name="download" /> {isSubmitting ? "Готовим файл…" : "Выгрузить"}</button>
        </form>
    </div>
}
