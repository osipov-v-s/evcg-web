import { useCallback, useState } from "react"
import toast from "react-hot-toast"
import { vrTestApi } from "../../../api/vrTestApi"
import { useAuth } from "../../../hooks/useAuth"
import type { VRTest } from "../../../types/vrTest.types"
import { ActionButton } from "../../ui/action-button/ActionButton"
import { ConfirmDialog } from "../../ui/confirm-dialog/ConfirmDialog"
import { timestamp, type VrEntry } from "./library"
import { useResultData } from "./useResultData"
import { points, Report } from "./Report"

const help = [
    "Интерес складывается из ответов на шесть вопросов об отношении к профессии. Здесь нет правильных и неправильных ответов.",
    "В шести заданиях на знания нужно выбрать по два ответа. Каждая верная отметка даёт один балл. Всего можно набрать 12 баллов.",
    "В шапке указано общее время пройденных опросов по этой профессии. Само занятие в VR-очках в него не входит.",
]

interface VrProps {
    entry: VrEntry
    onDelete: () => void
}

function DeleteResults({ entry, onDelete }: VrProps) {
    const { getToken } = useAuth()
    const [open, setOpen] = useState(false)
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState<string>()

    async function remove() {
        if (busy) return
        setBusy(true)
        setError(undefined)
        try {
            await vrTestApi.resetTests(getToken(), entry.professionId)
        } catch {
            setBusy(false)
            setError("Не удалось удалить результаты. Попробуй ещё раз.")
            return
        }
        setOpen(false)
        toast.success("Результаты удалены · " + entry.label)
        onDelete()
    }

    return (
        <>
            <ActionButton className="rp-delete-vr" variant="text" size="sm" textColor="var(--danger-text)" icon="trash"
                aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
                Удалить результаты
            </ActionButton>
            <ConfirmDialog
                open={open}
                title="Удалить результаты VR-теста?"
                message={"Все баллы и ответы по профессии «" + entry.label + "» будут удалены. Восстановить их не получится."}
                confirmLabel="Удалить"
                busy={busy}
                error={error}
                onConfirm={remove}
                onClose={() => {
                    setOpen(false)
                    setError(undefined)
                }}
            />
        </>
    )
}

function SavedAnswers({ professionId }: { professionId: number }) {
    const token = useAuth().getToken()
    const { data, failed, retry } = useResultData(useCallback(
        () => vrTestApi.getMyTestsByProfessionId(token, professionId), [token, professionId],
    ))
    if (failed) return <p role="alert">Ответы недоступны. <ActionButton variant="text" size="sm" onClick={retry}>Повторить</ActionButton></p>
    if (!data) return <p role="status">Загружаем ответы…</p>
    const records = data.filter(row => row.typeName === "motivation")
        .sort((a, b) => timestamp(a.createdAt) - timestamp(b.createdAt))
    return <Answers before={records[0]} after={records[1]} />
}

function Answers({ before, after }: { before?: VRTest, after?: VRTest }) {
    const [expanded, setExpanded] = useState(false)
    const first = new Map(before?.answers?.map(answer => [answer.questionText, answer.answerText] as const))
    const last = new Map(after?.answers?.map(answer => [answer.questionText, answer.answerText] as const))
    const questions = Array.from(new Set([...first.keys(), ...last.keys()]))
    if (!questions.length) return null
    return (
        <div className="rp-attitude">
            <ActionButton fullWidth tone="soft" aria-expanded={expanded} aria-controls="rp-answers"
                onClick={() => setExpanded(!expanded)}>
                {expanded ? "Скрыть ответы" : "Показать ответы об отношении к профессии"}
            </ActionButton>
            <div id="rp-answers" className="rp-answers" hidden={!expanded}>
                {questions.map(question => (
                    <div key={question}>
                        <strong>{question}</strong>
                        <div role="group" aria-labelledby="rp-before">
                            <span className="rp-answer-stage" aria-hidden="true">До VR</span>
                            {first.get(question) ?? "Нет данных"}
                        </div>
                        {after && (
                            <div role="group" aria-labelledby="rp-after">
                                <span className="rp-answer-stage" aria-hidden="true">После VR</span>
                                {last.get(question) ?? "Нет данных"}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

function metric(label: string, records: VRTest[], knowledge = false) {
    const before = records[0]?.score
    const after = records[1]?.score
    const change = before == null || after == null ? null : after - before
    return { label, knowledge, before, after, change }
}

function difference(value: number) {
    return value === 0 ? "Без изменений" : (value > 0 ? "+" : "−") + points(Math.abs(value))
}

function summary(stage: number, interest: number | null, knowledge: number | null) {
    if (!stage) return "Сохранилась только часть опроса. Для сравнения нужны баллы за интерес и за знания на каждом этапе."
    if (stage === 1) return "Это твой результат до занятия в VR. После занятия пройди второй опрос, чтобы сравнить знания и интерес к профессии."
    if (interest === null || knowledge === null) return "Оба этапа завершены. Для сравнения не хватает части баллов."
    const motivation = interest > 0 ? "Интерес к профессии вырос" : interest < 0 ? "Интерес к профессии снизился" : "Интерес к профессии не изменился"
    const skills = knowledge > 0 ? "ты выбрал больше верных ответов" : knowledge < 0 ? "ты выбрал меньше верных ответов" : "количество верных ответов осталось прежним"
    return motivation + ". В заданиях на знания " + skills + "."
}

export function VrReport({ entry, onDelete }: VrProps) {
    // Сервер хранит части раздельно. Сопоставляем их по порядку внутри каждого вида,
    // даже если два запроса одного этапа завершились в обратном порядке.
    const motivation = entry.records.filter(record => record.typeName === "motivation")
    const knowledge = entry.records.filter(record => record.typeName === "knowledge")
    const rows = [metric("Интерес к профессии", motivation), metric("Знания", knowledge, true)]
    const changes = rows.filter(row => row.change !== null)
    const seconds = entry.records.reduce((sum, record) => sum + (record.completionTimeSeconds ?? 0), 0)
    const complete = entry.stage === 2
    return (
        <Report test="VR-тест" title={entry.label} seconds={seconds}
            summary={summary(entry.stage, rows[0].change, rows[1].change)}
            chart={complete ? "До и после VR" : entry.stage ? "Результат до VR" : "Часть результата"} help={help}>
            <div className="rp-comparison">
                <table className="rp-vr-table" aria-labelledby="rp-chart">
                    <thead><tr>
                        <th scope="col">Показатель</th>
                        <th scope="col" id="rp-before">До VR</th>
                        <th scope="col" id="rp-after">После VR</th>
                    </tr></thead>
                    <tbody>
                        {rows.map(row => (
                            <tr key={row.label}>
                                <th scope="row">{row.label}</th>
                                {[row.before, row.after].map((value, i) => value == null
                                    ? <td key={i} className="rp-pending">Нет данных</td>
                                    : <td key={i}>{row.knowledge ? value + " из 12" : points(value)}</td>)}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {complete && changes.length > 0 && (
                    <section className="rp-vr-changes" aria-labelledby="rp-changes-title">
                        <h4 id="rp-changes-title" className="rp-changes-title">Изменения после VR</h4>
                        <dl className="rp-changes-list">
                            {changes.map(({ label, change }) => change !== null && (
                                <div key={label}>
                                    <dt>{label}</dt>
                                    <dd className={change > 0 ? "rp-increase" : undefined}>{difference(change)}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}
                {motivation.some(row => !row.answers?.length)
                    ? <SavedAnswers professionId={entry.professionId} />
                    : <Answers before={motivation[0]} after={motivation[1]} />}
                <DeleteResults entry={entry} onDelete={onDelete} />
            </div>
        </Report>
    )
}
