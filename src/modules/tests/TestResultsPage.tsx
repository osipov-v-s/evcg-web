import { useCallback } from "react"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { testsList } from "../../config/tests/testCatalog"
import { useAuth } from "../../hooks/useAuth"
import { useIsMobile } from "../../hooks/useIsMobile"
import { ActionButton } from "../ui/action-button/ActionButton"
import { DropdownField } from "../ui/dropdown-field/DropdownField"
import { Icon } from "../ui/icon/Icon"
import { SegmentedControl } from "../ui/segmented-control/SegmentedControl"
import { asPsychEntry, formatDate, loadPsych, loadVr, psychKey, type Entry } from "./results/library"
import { useResultData } from "./results/useResultData"
import { PsychReport } from "./results/PsychReport"
import { VrReport } from "./results/VrReport"
import "./TestResultsPage.css"

function Choice({ entry }: { entry: Entry }) {
    const date = formatDate(entry.date)
    const name = <span className="rp-choice-name">{entry.label}{date && <time dateTime={entry.date}>{date}</time>}</span>
    if ("item" in entry) return <span className="rp-choice"><Icon name={entry.item.icon} />{name}</span>

    const stages = "Пройдено этапов " + entry.stage + " из 2"
    return (
        <span className="rp-vr-choice">
            <span className="rp-vr-stages" role="img" aria-label={stages} title={stages}>
                <i className={entry.stage >= 1 ? "rp-passed" : ""} />
                <i className={entry.stage >= 2 ? "rp-passed" : ""} />
            </span>
            {name}
        </span>
    )
}

const path = (key: string) => "/my-results/" + key
const views = [
    { value: "common", label: "Психологические", icon: "brain" },
    { value: "vr", label: "VR-тесты", icon: "vr" },
] as const

export function TestResultsPage() {
    const { pathname, state, search } = useLocation()
    const { testType, professionId } = useParams()
    const navigate = useNavigate()
    const compact = useIsMobile(982)
    const token = useAuth().getToken()
    const direct = testsList.find(item => item.pathResults === pathname.replace(/\/$/, ""))
    const vr = !!professionId || testType === "vr" || testType?.startsWith("vr-")
        || (!testType && !direct && new URLSearchParams(search).get("view") === "vr")
    const requested = professionId ? "vr-" + professionId : direct ? psychKey(direct) : testType
    const load = useCallback((): Promise<Entry[]> => vr ? loadVr(token, professionId) : loadPsych(token), [token, vr, professionId])
    const { data, loading, failed, retry } = useResultData(load)
    const entries = [...(data ?? [])]
    // Показываем только что сохранённую работу и при задержке обновления общего списка.
    if (direct && state?.isViewMode && state.psychTest) {
        const saved = asPsychEntry(direct, state.psychTest)
        const index = entries.findIndex(entry => entry.key === saved.key)
        if (index >= 0) entries[index] = saved
        else entries.push(saved)
    }
    const selected = entries.find(entry => entry.key === requested
        || ("item" in entry && entry.item.name.toLowerCase() === requested?.toLowerCase()))
    const current = selected ?? (!requested || requested === "vr" ? entries[0] : undefined)

    function afterDelete(key: string) {
        const index = entries.findIndex(entry => entry.key === key)
        const next = entries[index + 1] ?? entries[index - 1]
        retry()
        navigate(path(next?.key ?? "vr"), { replace: true })
    }

    return (
        <div className="rp-dashboard">
            <section className="rp-card rp-library" aria-label="Результаты по тестам">
                <SegmentedControl label="Виды результатов" hideLabel className="rp-report-tabs"
                    options={views} value={vr ? "vr" : "common"}
                    onChange={value => navigate(value === "vr" ? path("vr") : "/my-results")} />
                {entries.length > 0 && (compact ? (
                    <DropdownField label="Выбери результат" hideLabel placeholder="Выбери результат"
                        wrapperClassName="rp-picker" size="sm" textColor="var(--blue)" backgroundColor="var(--light)"
                        value={current?.key ?? ""} onChange={key => navigate(path(key))}
                        options={entries.map(entry => ({
                            value: entry.key,
                            label: [entry.label, formatDate(entry.date), "stage" in entry && "Этапов пройдено " + entry.stage + " из 2"].filter(Boolean).join(" · "),
                            content: <Choice entry={entry} />,
                        }))} />
                ) : (
                    <nav className="rp-choices" aria-label="Выбери результат">
                        {entries.map(entry => (
                            <ActionButton variant="text" fullWidth key={entry.key} to={path(entry.key)}
                                aria-current={entry === current ? "true" : undefined}>
                                <Choice entry={entry} />
                            </ActionButton>
                        ))}
                    </nav>
                ))}
                {failed && <div role="alert">
                    Не удалось загрузить список результатов.
                    <ActionButton size="sm" variant="text" onClick={retry}>Повторить</ActionButton>
                </div>}
            </section>
            <div className="rp-report">
                {state?.saveWarning && <p className="rp-card" role="alert">{state.saveWarning}</p>}
                {current ? ("item" in current
                    ? <PsychReport key={current.key} entry={current} />
                    : <VrReport key={current.key} entry={current} onDelete={() => afterDelete(current.key)} />)
                    : loading ? <p className="rp-card" role="status">Загружаем результаты…</p>
                    : !failed && (
                        <section className="rp-card rp-empty">
                            <Icon name="chart" />
                            <h2>{entries.length ? "Результат не найден" : vr ? "Результатов VR-тестов пока нет" : "Результатов пока нет"}</h2>
                            <p>{entries.length ? "Выбери другую работу из списка." : vr
                                ? "Здесь появятся баллы и ответы после первого опроса."
                                : "Пройди первый психологический тест. Здесь появятся твои баллы и разбор результата."}</p>
                            {!vr && !entries.length && <ActionButton to="/tests" size="sm">Выбрать тест</ActionButton>}
                        </section>
                    )}
            </div>
        </div>
    )
}
