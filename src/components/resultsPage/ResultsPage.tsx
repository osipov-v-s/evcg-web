import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Brain, Glasses, ArrowRight } from "lucide-react"
import { useAuth } from "../../contexts/AuthContext"
import { testApi } from "../../services/api/testApi"
import { vrTestApi } from "../../services/api/vrTestsApi"
import { specialistsAPI } from "../../services/api/specialistApi"
import { formatDateTime } from "../../services/dates/formatDate"
import { TestResultResponse } from "../../types/testTypes"
import { VRTest } from "../../types/vrTests/VRTest"
import { TestItem, testsList } from "../testsPage/TestsData"
import { NoResults } from "../ui/noResultComponent/NoResult"
import { PsychSummary, VrSummary } from "./ResultSummary"
import "./css/resultsPageStyles.css"

interface SavedResult {
    key: string
    title: string
    date?: string
    report: { item: TestItem, result: TestResultResponse } | { professionId: number, tests: VRTest[] }
}

async function loadResults(token: string, vr: boolean): Promise<SavedResult[]> {
    if (!vr) {
        const recent = await testApi.getRecentTests(token)
        return testsList.filter(item => recent?.[item.name]).map(item => ({
            key: item.id,
            title: item.label,
            date: recent[item.name].createdAt,
            report: { item, result: recent[item.name] },
        }))
    }

    // История доступна и для профессий, которые убрали из текущего каталога.
    const history = await vrTestApi.getMyTests(token)
    const professions = history.some(test => !test.professionName)
        ? await specialistsAPI.getProfessions().catch(() => [])
        : []
    const groups = new Map<number, VRTest[]>()
    for (const test of history) {
        const group = groups.get(test.professionId) ?? []
        group.push(test)
        groups.set(test.professionId, group)
    }
    return Array.from(groups, ([professionId, tests]) => ({
        key: "vr-" + professionId,
        title: tests.find(test => test.professionName)?.professionName
            || professions.find(prof => prof.id === professionId)?.name || "Профессия №" + professionId,
        date: tests.map(test => test.createdAt || "").sort().pop(),
        report: { professionId, tests },
    }))
}

export function ResultsPage() {
    const { testType } = useParams()
    const navigate = useNavigate()
    const token = useAuth().getToken()
    const vr = testType === "vr" || !!testType?.startsWith("vr-")
    const [entries, setEntries] = useState<SavedResult[]>()
    const [failed, setFailed] = useState(false)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let active = true
        setEntries(undefined)
        setFailed(false)
        loadResults(token, vr).then(data => {
            if (active) setEntries(data)
        }).catch(() => {
            if (active) setFailed(true)
        })
        return () => { active = false }
    }, [token, vr, attempt])

    const current = entries?.find(entry => entry.key === testType) ?? entries?.[0]
    const select = (key: string) => navigate("/my-results/" + key)
    const openReport = () => {
        if (!current) return
        const report = current.report
        if ("professionId" in report) {
            navigate("/tests/vr/" + report.professionId + "/results")
        } else if (report.item.pathResults) {
            // Существующие страницы распознают сохранённую попытку по этим двум полям.
            navigate(report.item.pathResults, { state: { isViewMode: true, psychTest: report.result } })
        }
    }

    return (
        <div className="results-wrapper pupil-results">
            <section className="result-library">
                <div className="result-tabs">
                    <button aria-pressed={!vr} onClick={() => navigate("/my-results")}><Brain /> Психологические</button>
                    <button aria-pressed={vr} onClick={() => select("vr")}><Glasses /> VR-тесты</button>
                </div>
                {current && <>
                    <nav aria-label="Выберите результат">
                        {entries?.map(entry => {
                            const Icon = "item" in entry.report ? entry.report.item.icon : Glasses
                            return (
                                <button key={entry.key} aria-current={entry === current} onClick={() => select(entry.key)}>
                                    <Icon />
                                    <span>{entry.title}
                                        {entry.date && <time dateTime={entry.date}>{formatDateTime(entry.date)}</time>}
                                    </span>
                                </button>
                            )
                        })}
                    </nav>
                    <select aria-label="Выберите результат" value={current.key} onChange={event => select(event.target.value)}>
                        {entries?.map(entry => <option key={entry.key} value={entry.key}>{entry.title}</option>)}
                    </select>
                </>}
            </section>
            <div className="saved-report" key={current?.key}>
                {failed ? (
                    <NoResults variant="error" title="Ошибка загрузки" message="Не удалось загрузить результаты."
                        actionText="Повторить" onAction={() => setAttempt(value => value + 1)} />
                ) : !entries ? (
                    <p role="status">Загружаем результаты…</p>
                ) : current ? (
                    <>
                        <header>
                            <h2>{current.title}</h2>
                            {current.date && <time dateTime={current.date}>{formatDateTime(current.date)}</time>}
                        </header>
                        {"item" in current.report
                            ? <PsychSummary {...current.report} />
                            : <VrSummary tests={current.report.tests} />}
                        <button className="test-result-card" onClick={openReport}>Подробный результат <ArrowRight /></button>
                    </>
                ) : (
                    <NoResults title="Результатов пока нет" message="Здесь появятся результаты пройденных тестов."
                        actionText="Выбрать тест" onAction={() => navigate(vr ? "/tests?view=vr" : "/tests")} />
                )}
            </div>
        </div>
    )
}
