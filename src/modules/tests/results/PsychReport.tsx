import { useCallback, useState } from "react"
import api from "../../../api/api"
import { testApi } from "../../../api/psychologicalTestApi"
import { useAuth } from "../../../hooks/useAuth"
import { calculateTemperament } from "../../../services/tests/temperament/scoring"
import type { PersonalityTypeProfession } from "../../../types/tests/personality-type/types"
import type { TestResultResponse } from "../../../types/test.types"
import { ActionButton } from "../../ui/action-button/ActionButton"
import { EysenckCircle } from "../psychological/temperament/EysenckCircle"
import { describeScale, guides } from "./guides"
import { formatDate, timestamp, type PsychEntry } from "./library"
import { plural, points, Report } from "./Report"
import { useResultData } from "./useResultData"

interface Score {
    label: string
    value: number
    note?: string
    maximum?: number
}

interface EntryProps { entry: PsychEntry }

function Scores({ rows, unit, signed = false, limited = false }: { rows: Score[], unit: string, signed?: boolean, limited?: boolean }) {
    const [expanded, setExpanded] = useState(false)
    const scale = Math.max(1, ...rows.map(row => Math.abs(row.value)))
    const visible = expanded ? rows : rows.slice(0, 3)
    const prefix = limited ? "последние " : plural.select(rows.length) === "one" ? "" : "все "
    return <>
        <ol id="rp-scores" className={"rp-scores" + (signed ? " rp-signed" : "")}>
            {visible.map(({ label, value, note, maximum }, index) => {
                const width = Math.min(1, Math.abs(value) / (maximum ?? scale)) * (signed ? 50 : 100)
                const text = maximum ? value.toLocaleString("ru-RU") + " из " + maximum
                    : signed ? (value > 0 ? "+" : value < 0 ? "−" : "") + Math.abs(value) : points(value)
                return (
                    <li key={index} className={value < 0 ? "rp-negative" : undefined}>
                        <div className="rp-score-label"><strong>{label}</strong><b>{text}</b></div>
                        <div className="rp-track" aria-hidden="true"><i style={{ width: width + "%" }} /></div>
                        {note && <p>{note}</p>}
                    </li>
                )
            })}
        </ol>
        {rows.length > 3 && (
            <ActionButton tone="soft" fullWidth className="rp-more" aria-expanded={expanded}
                aria-controls="rp-scores" onClick={() => setExpanded(!expanded)}>
                {expanded ? "Свернуть" : "Показать " + prefix + rows.length + " " + unit}
            </ActionButton>
        )}
    </>
}

function parameter(result: TestResultResponse, name: string) {
    return result.psychParams.find(p => p.name === name)?.param
}

function MissingScores() {
    return <p className="rp-card" role="status">Для этой работы не хватает данных, чтобы показать разбор.</p>
}

function Temperament({ entry: { result, item } }: EntryProps) {
    const ext = parameter(result, "extrav_introver_score")
    const neu = parameter(result, "neirotizm_score")
    const sincerity = parameter(result, "sincerity_score")
    if (ext == null || neu == null || sincerity == null) return <MissingScores />
    const valid = sincerity <= 4
    const type = calculateTemperament(result).name
    const guide = guides[item.name]
    const rows = [
        { label: "Экстраверсия", value: ext, maximum: 24, note: "Чем выше балл, тем чаще тебе хочется общаться с другими людьми." },
        { label: "Нейротизм", value: neu, maximum: 24, note: "Эта шкала показывает, насколько сильно ты реагируешь на переживания." },
        { label: "Искренность", value: sincerity, maximum: 9, note: valid
            ? "Результат можно интерпретировать. На этой шкале важен порог в 4 балла."
            : "При результате выше 4 баллов определить тип сложно." },
    ]
    const descriptions: Record<string, string> = {
        Сангвиник: "В новой группе тебе обычно легко начать разговор, а при смене планов — быстро перестроиться.",
        Холерик: "Ты можешь быстро увлечься новой идеей и ярко реагировать, если что-то идёт не по плану.",
        Флегматик: "Возможно, тебе удобнее сначала присмотреться к новой группе и спокойно включиться в общее дело.",
        Меланхолик: "Возможно, ты замечаешь даже небольшие перемены в настроении других и предпочитаешь знакомую обстановку.",
    }
    const summary = valid ? "По ответам тебе близок этот тип темперамента. " + descriptions[type]
        : "На шкале искренности больше 4 баллов. По этим ответам сложно определить темперамент."
    return (
        <Report test={item.label} seconds={result.completionTimeSeconds} title={valid ? type : "Тип не определён"}
            summary={summary} chart={valid ? guide.chart : "Шкалы Айзенка"} help={guide.help}>
            <div className="rp-chart-body">
                {valid && <EysenckCircle extraversion={ext} neuroticism={neu} type={type} />}
                <Scores rows={rows} unit="" />
            </div>
        </Report>
    )
}

function Engineering({ entry: { result, item } }: EntryProps) {
    const value = parameter(result, "engineering_thinking_level")
    if (value == null) return <MissingScores />
    const maximum = item.questionscount
    const guide = guides[item.name]
    const summary = "Верно решено " + Math.round(100 * value / maximum)
        + "% заданий. В них нужно было представить движение деталей по рисунку. Например, определить, куда повернётся соседняя шестерня."
    return (
        <Report test={item.label} seconds={result.completionTimeSeconds} title={value + " из " + points(maximum)}
            summary={summary} chart={guide.chart} help={guide.help}>
            <Scores rows={[{ label: "Верные ответы", value, maximum,
                note: value === maximum ? "Все задания решены верно." : "Без верного ответа — " + (maximum - value) + ".",
            }]} unit="" />
        </Report>
    )
}

const historyLimit = 10

function Potential({ entry: { result, item } }: EntryProps) {
    const token = useAuth().getToken()
    const { data, loading, failed, retry } = useResultData(useCallback(
        () => testApi.getTestsByType(token, item.name), [token, item.name],
    ))
    const guide = guides[item.name]
    const latest = parameter(result, "iq_score")
    if (latest == null) return <MissingScores />
    const history = [...(data ?? [])]
    if (!history.length || timestamp(result.createdAt) > Math.max(...history.map(row => timestamp(row.createdAt)))) {
        history.unshift(result)
    }
    history.sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt))
    const rows = history.flatMap((attempt, index) => {
        const value = parameter(attempt, "iq_score")
        return value == null ? [] : [{ value, label: formatDate(attempt.createdAt) || "Попытка №" + (history.length - index) }]
    })
    const mean = rows.length ? rows.reduce((sum, row) => sum + row.value, 0) / rows.length : latest
    const recent = rows.slice(0, historyLimit)
    const form = plural.select(recent.length)
    const attempts = form === "one" ? "попытку" : form === "few" ? "попытки" : "попыток"
    return (
        <Report test={item.label} seconds={history[0].completionTimeSeconds} title={points(rows[0]?.value ?? latest)}
            summary="В этом тесте ты искал закономерности в рядах фигур. Например, чтобы заполнить пустую клетку, нужно было заметить, как меняется форма или поворачивается рисунок."
            chart={guide.chart} help={guide.help}>
            {loading && <p role="status">Загружаем историю…</p>}
            {failed && <p role="alert">История недоступна. <ActionButton variant="text" size="sm" onClick={retry}>Повторить</ActionButton></p>}
            {data && rows.length > 0 && <p className="rp-average">В среднем за все попытки — {mean.toLocaleString("ru-RU", { maximumFractionDigits: 1 })}</p>}
            <Scores rows={recent} unit={attempts} limited={rows.length > historyLimit} />
        </Report>
    )
}

function leadingSummary(test: string, first: Score, second?: Score) {
    const example = first.note ? first.note[0].toLowerCase() + first.note.slice(1) : ""
    if (test === "Professional-Orientation-Holland" && first.note) return first.note
    if (example) {
        switch (test) {
            case "Group-Roles": return "В команде тебе близка эта роль. Такой участник " + example
            case "Career-Anchors": return "Судя по ответам, в будущей работе тебе особенно важно " + example
            case "Professional-Orientation-Klimov": return "Ты чаще выбирал занятия, в которых можно " + example
            case "Professional-Preferences": return "Судя по ответам, тебе нравится " + example
            case "Interests-Map": return "Больше всего тебя увлекает это направление. Например, тебе может быть интересно " + example
        }
    }
    return second ? "Следом идёт «" + second.label + "» — " + points(second.value) + "."
        : "Это направление набрало больше всего баллов."
}

function Ranking({ entry: { result, item }, rows }: EntryProps & { rows: Score[] }) {
    const guide = guides[item.name]
    const signed = item.name === "Interests-Map"
    const ranked = [...rows].sort((a, b) => b.value - a.value)
    const first = ranked[0]
    if (!first) return <MissingScores />
    const leaders = ranked.filter(row => row.value === first.value)
    const tied = leaders.length > 1
    const neutral = first.value <= 0 || (tied && leaders.length === rows.length)
    const title = neutral ? "Без явного лидера" : tied ? "Несколько ведущих шкал" : first.label
    const summary = neutral ? "Сравни баллы по шкалам. Сейчас ни одна из них явно не выделяется."
        : tied ? "Одинаковый результат по нескольким шкалам — " + points(first.value) + ". "
            + leaders.map(row => "«" + row.label + "»").join(", ") + "."
        : leadingSummary(item.name, first, ranked[1])
    return (
        <Report test={item.label} seconds={result.completionTimeSeconds} title={title}
            summary={summary} chart={guide.chart} help={guide.help}>
            <Scores rows={ranked} unit={guide.unit} signed={signed} />
        </Report>
    )
}

async function loadTypes() {
    const { data } = await api.get<PersonalityTypeProfession[]>("/public/prof_holland/data/profHollandTypes.json")
    return data
}

function Personality({ entry }: EntryProps) {
    const { data, failed, retry } = useResultData(loadTypes)
    if (!data) return <div className="rp-card" role="status">
        {failed ? <>Не удалось загрузить описания типов. <ActionButton onClick={retry} size="sm">Повторить</ActionButton></> : "Загружаем типы…"}
    </div>
    // В сохранённой работе могут отсутствовать типы, не получившие ни одного балла.
    const rows = data.map(type => ({
        label: type.title, note: type.short, value: parameter(entry.result, type.name) ?? 0,
    }))
    return <Ranking entry={entry} rows={rows} />
}

export function PsychReport({ entry }: EntryProps) {
    switch (entry.item.name) {
        case "Temperament": return <Temperament entry={entry} />
        case "Engineering-Thinking": return <Engineering entry={entry} />
        case "Intellectual-Potential": return <Potential entry={entry} />
        case "Professional-Orientation-Holland": return <Personality entry={entry} />
        default: {
            const { name } = entry.item
            const rows = entry.result.psychParams.map(param => ({
                ...describeScale(name, param.name), value: param.param, maximum: guides[name].maximum,
            }))
            return <Ranking entry={entry} rows={rows} />
        }
    }
}
