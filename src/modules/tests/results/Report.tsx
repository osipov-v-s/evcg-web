import type { ReactNode } from "react"
import { ActionButton } from "../../ui/action-button/ActionButton"
import { Icon } from "../../ui/icon/Icon"
import { Modal, ModalClose } from "../../ui/modal/Modal"

export const plural = new Intl.PluralRules("ru")

export function points(value: number) {
    const form = plural.select(value)
    return value.toLocaleString("ru-RU") + " " + (form === "one" ? "балл" : form === "many" ? "баллов" : "балла")
}

function duration(seconds: number) {
    const minutes = Math.floor(seconds / 60)
    const rest = seconds % 60
    return [minutes && minutes + " мин", rest && rest + " с"].filter(Boolean).join(" ")
}

interface ReportProps {
    test: string
    title: string
    seconds: number
    summary: string
    chart: string
    help: string[]
    children: ReactNode
}

export function Report({ test, title, seconds, summary, chart, help, children }: ReportProps) {
    return (
        <article className="rp-report" aria-label={test}>
            <section className="rp-card rp-summary" aria-live="polite" aria-atomic="true">
                <div className="rp-meta">
                    <h2 className="rp-test">{test}</h2>
                    {seconds > 0 && <span><Icon name="clock" />{duration(seconds)}</span>}
                </div>
                <h3 className="rp-title">{title}</h3>
                <p className="rp-description">{summary}</p>
            </section>
            <section className="rp-card rp-breakdown" aria-labelledby="rp-chart">
                <div className="rp-chart-head">
                    <h3 id="rp-chart" className="rp-chart">{chart}</h3>
                    <Modal className="rp-modal" title="Как читать баллы?" trigger={
                        <ActionButton variant="text" icon="question" size="sm">Как читать баллы?</ActionButton>
                    }>
                        {help.map(text => <p key={text}>{text}</p>)}
                        <ModalClose asChild><ActionButton fullWidth>Понятно</ActionButton></ModalClose>
                    </Modal>
                </div>
                {children}
            </section>
        </article>
    )
}
