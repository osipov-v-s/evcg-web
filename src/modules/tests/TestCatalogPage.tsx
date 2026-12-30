import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { useIsMobile } from "../../hooks/useIsMobile"
import { ActionButton } from "../ui/action-button/ActionButton"
import { ProgressBar } from "../ui/progress-bar/ProgressBar"
import { SegmentedControl } from "../ui/segmented-control/SegmentedControl"
import { StatusMessage } from "../ui/status-message/StatusMessage"
import { Switch } from "../ui/switch/Switch"
import { TestCard } from "./catalog/test-card/TestCard"
import { VrTestList } from "./catalog/vr-test-list/VrTestList"
import { loadCatalog, type CatalogEntry, type CatalogView } from "../../services/tests/loadCatalog"
import { testsList } from "../../config/tests/testCatalog"
import "./TestCatalogPage.css"

type CatalogState =
    | { view: CatalogView; status: "loading" | "error" }
    | { view: CatalogView; status: "ready"; entries: CatalogEntry[] }

function completedUnits({ item, result }: CatalogEntry) {
    return item.stage ?? (result ? 1 : 0)
}

export function TestCatalogPage() {
    const [params, setParams] = useSearchParams()
    const view = params.get("view") === "vr" ? "vr" : "common"
    const compact = useIsMobile(540)
    const views = [
        { value: "common", label: compact ? "Психологические" : "Психологические тесты", icon: "brain" },
        { value: "vr", label: "VR-тесты", icon: "vr" },
    ] as const
    const { getToken } = useAuth()
    const token = getToken()
    const [hidden, setHidden] = useState({ common: false, vr: false })
    const [catalog, setCatalog] = useState<CatalogState>({ view, status: "loading" })
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let active = true
        setCatalog({ view, status: "loading" })
        loadCatalog(view, token).then(entries => {
            if (active) setCatalog({ view, status: "ready", entries })
        }).catch(() => {
            if (active) setCatalog({ view, status: "error" })
        })
        return () => { active = false }
    }, [view, token, attempt])

    const changeView = (value: CatalogView) => {
        const next = new URLSearchParams(params)
        next.set("view", value)
        setParams(next)
    }
    const hideCompleted = (checked: boolean) => setHidden(previous => ({ ...previous, [view]: checked }))
    const entries = catalog.view === view && catalog.status === "ready" ? catalog.entries : []
    // Считаем по всему списку. Переключатель «Скрыть пройденное» меняет только видимые карточки.
    const units = view === "vr" ? 2 : 1
    const completed = entries.reduce((sum, entry) => sum + completedUnits(entry), 0)
    const total = entries.length * units
    const progressText = `${completed} из ${total}`
    const visible = hidden[view] ? entries.filter(entry => completedUnits(entry) < units) : entries

    const retry = () => setAttempt(value => value + 1)

    const renderList = () => {
        if (catalog.view !== view || catalog.status === "loading") {
            return <div className="pv-catalog-message" role="status">Загружаем тесты…</div>
        }
        if (catalog.status === "error" && view === "common") {
            // Сбой загрузки результатов не должен мешать начать психологический тест.
            return (
                <>
                    <div className="pv-catalog-message" role="alert">
                        Не удалось загрузить прогресс. Тесты доступны.
                        <ActionButton size="sm" tone="soft" onClick={retry}>Повторить</ActionButton>
                    </div>
                    <div className="pv-catalog-grid">
                        {testsList.map(item => <TestCard key={item.id} item={item} />)}
                    </div>
                </>
            )
        }
        if (catalog.status === "error") {
            return (
                <StatusMessage
                    variant="error"
                    title="Не удалось загрузить тесты"
                    message="Проверь подключение к интернету и попробуй ещё раз."
                    actionText="Повторить"
                    onAction={retry}
                />
            )
        }
        if (!entries.length) {
            return <div className="pv-catalog-message" role="status">Тесты пока недоступны.</div>
        }

        return (
            <div className="pv-catalog-grid">
                {view === "vr"
                    ? <VrTestList entries={visible} />
                    : visible.map(entry => <TestCard key={entry.item.id} {...entry} />)}
                {!visible.length && (
                    <div className="pv-catalog-message pv-catalog-complete" role="status">
                        <h2>{view === "vr" ? "Все этапы VR пройдены" : "Все тесты пройдены"}</h2>
                        <ActionButton size="sm" to={view === "vr" ? "/my-results/vr" : "/my-results"}>
                            Мои результаты
                        </ActionButton>
                        <ActionButton size="sm" tone="soft" onClick={() => hideCompleted(false)}>
                            Показать все
                        </ActionButton>
                    </div>
                )}
            </div>
        )
    }

    return (
        <div className="pv-catalog">
            <div className="pv-catalog-toolbar">
                <SegmentedControl
                    label="Вид тестов"
                    hideLabel
                    className="pv-catalog-tabs"
                    options={views}
                    value={view}
                    onChange={changeView}
                    size="lg"
                />
                {entries.length > 0 && (
                    <div className="pv-catalog-controls">
                        <div className="pv-catalog-progress">
                            <span>Пройдено <strong>{progressText}</strong></span>
                            <ProgressBar
                                className="pv-catalog-meter"
                                variant="segmented"
                                value={completed}
                                max={total}
                                aria-label={view === "vr" ? "Этапы VR" : "Психологические тесты"}
                                aria-valuetext={`Пройдено ${progressText}`}
                            />
                        </div>
                        <Switch
                            className="pv-catalog-filter"
                            label="Скрыть пройденное"
                            size={compact ? "sm" : "md"}
                            checked={hidden[view]}
                            onChange={hideCompleted}
                        />
                    </div>
                )}
            </div>
            {renderList()}
        </div>
    )
}
