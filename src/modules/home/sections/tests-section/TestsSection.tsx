import { useEffect, useRef, useState } from "react"
import { useAuth } from "../../../../hooks/useAuth"
import { useTestAccess } from "../../../../hooks/useTestAccess"
import { ActionButton } from "../../../ui/action-button/ActionButton"
import { ModalClose } from "../../../ui/modal/Modal"
import { TestCard } from "../../../tests/catalog/test-card/TestCard"
import { loadCatalog, type CatalogEntry } from "../../../../services/tests/loadCatalog"
import { previewCount, testPreviews } from "../../../../config/home/testPreviews"
import "./TestsSection.css"

function AccessAction({ access }: { access: ReturnType<typeof useTestAccess> }) {
    if (access === "loading") return <p role="status">Проверяем профиль…</p>
    if (access === "unavailable") return <p>Прохождение тестов доступно школьникам и специалистам.</p>

    const guest = access === "guest"
    return (
        <>
            <p className="pv-catalog-description">
                {guest
                    ? "Чтобы пройти тест и сохранить результат, войди в аккаунт."
                    : "Чтобы начать тест, заполни и сохрани профиль."}
            </p>
            <ModalClose asChild>
                <ActionButton fullWidth icon="arrow-right" iconPosition="right" to={guest ? "/login" : "/profile"}>
                    {guest ? "Войти" : "Перейти в профиль"}
                </ActionButton>
            </ModalClose>
        </>
    )
}

export function TestsSection() {
    const { getToken } = useAuth()
    const access = useTestAccess()
    const token = access === "allowed" ? getToken() : ""
    const [entries, setEntries] = useState<CatalogEntry[]>([])
    const [expanded, setExpanded] = useState(false)
    const gridRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // После раскрытия кнопка уходит за список. С клавиатуры продолжаем с первой новой карточки.
        if (!expanded || !document.activeElement?.matches("[aria-controls='home-test-list']:focus-visible")) return
        const firstNewCard = gridRef.current?.children[previewCount]
        firstNewCard?.querySelector<HTMLButtonElement>("button:enabled")?.focus()
    }, [expanded])

    useEffect(() => {
        if (!token) return
        let active = true
        // Карточки доступны сразу, результаты добавляем только при успешной загрузке.
        loadCatalog("common", token).then(data => {
            if (active) setEntries(data)
        }).catch(() => {
            if (active) setEntries([])
        })
        return () => { active = false }
    }, [token])

    const startAction = access === "allowed" ? undefined : <AccessAction access={access} />
    const visible = expanded ? testPreviews : testPreviews.slice(0, previewCount)

    return (
        <section id="tests" aria-labelledby="home-tests-title">
            <div className="pv-heading">
                <h2 id="home-tests-title">Что ты узнаешь о себе?</h2>
                <p>Выбери карточку, чтобы познакомиться с тестом.</p>
            </div>
            <div className="pv-catalog-grid" id="home-test-list" ref={gridRef}>
                {visible.map(item => (
                    <TestCard
                        key={item.id}
                        item={item}
                        heading="h3"
                        result={token ? entries.find(entry => entry.item.id === item.id)?.result : undefined}
                        startAction={startAction}
                    />
                ))}
            </div>
            {testPreviews.length > previewCount && (
                <ActionButton
                    className="pv-all-tests"
                    tone="soft"
                    icon={expanded ? "arrow-up" : "arrow-down"}
                    iconPosition="right"
                    aria-expanded={expanded}
                    aria-controls="home-test-list"
                    onClick={() => setExpanded(value => !value)}
                >
                    {expanded ? "Свернуть список" : `Все ${testPreviews.length} тестов`}
                </ActionButton>
            )}
        </section>
    )
}
