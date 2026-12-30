import type { ReactElement } from "react"
import { useNavigate } from "react-router-dom"
import { ActionButton } from "../../../ui/action-button/ActionButton"
import { Icon } from "../../../ui/icon/Icon"
import type { CatalogEntry } from "../../../../services/tests/loadCatalog"
import { TestMeta } from "./TestMeta"
import { TestStartDialog } from "./TestStartDialog"
import "./TestCard.css"

interface TestCardProps extends CatalogEntry {
    heading?: "h2" | "h3"
    startAction?: ReactElement
}

const success = { color: "var(--success-bg)", textColor: "var(--correct-text)" }

// Для психологического теста передаём готовую работу в состояние маршрута.
// Страница VR сама загружает историю по профессии из адреса.
function TestActions({ item, result, startAction }: TestCardProps) {
    const navigate = useNavigate()

    if (item.stage === 2) {
        return (
            <>
                <span className="pv-catalog-done"><Icon name="double-check" />Оба этапа</span>
                <ActionButton
                    {...success}
                    size="sm"
                    className="pv-catalog-open"
                    icon="chart"
                    iconPosition="right"
                    aria-label={`Сравнить результаты. ${item.label}`}
                    to={item.pathResults}
                >
                    Сравнить
                </ActionButton>
            </>
        )
    }

    return (
        <>
            {(result || item.stage === 1) && (
                <ActionButton
                    {...success}
                    size="sm"
                    icon="check"
                    aria-label={`Результат${item.stage === 1 ? " до VR" : ""}. ${item.label}`}
                    onClick={() => navigate(item.pathResults, {
                        state: result ? { isViewMode: true, psychTest: result } : undefined,
                    })}
                >
                    {item.stage === 1 ? "Итог до VR" : "Результат"}
                </ActionButton>
            )}
            <TestStartDialog item={item} startAction={startAction} />
            {item.stage === 0 && (
                <ActionButton
                    size="sm"
                    disabled
                    icon="lock"
                    color="var(--segment-track)"
                    textColor="var(--field-muted)"
                    aria-label="После VR. Сначала пройди первый этап"
                >
                    После VR
                </ActionButton>
            )}
        </>
    )
}

export function TestCard({ item, heading: Heading = "h2", result, startAction }: TestCardProps) {
    return (
        <article className="pv-catalog-card" data-test-id={item.id}>
            <div className="pv-catalog-cover">
                <img src={item.image} data-cover={item.cover ?? "landscape"} alt="" loading="lazy" draggable={false} />
            </div>
            <Heading className="pv-catalog-title" title={item.label}>{item.label}</Heading>
            <div className="pv-catalog-foot">
                <TestMeta item={item} />
                <div className="pv-catalog-actions">
                    <TestActions item={item} result={result} startAction={startAction} />
                </div>
            </div>
        </article>
    )
}
