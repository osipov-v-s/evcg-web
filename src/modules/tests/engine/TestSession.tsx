import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { useActiveTest } from "../../../hooks/useActiveTest"
import { ActionButton } from "../../ui/action-button/ActionButton"
import { Modal, ModalClose } from "../../ui/modal/Modal"
import { Icon } from "../../ui/icon/Icon"
import { TestProgressBar } from "../questions/test-progress-bar/TestProgressBar"
import { instructions } from "../../../config/tests/instructions"
import type { QuestionLayout } from "../../../types/tests/baseTest"
import { useQuestionFit } from "../../../hooks/useQuestionFit"
import "./TestLayout.css"
import "./QuestionGrid.css"

interface Props {
    layout: QuestionLayout
    index: number
    answered: boolean[]
    dirty?: boolean
    skipped?: ReadonlySet<number>
    review?: () => void
    edition?: string
    profession?: string
    description?: string
    timerString?: string
    countdown: boolean
    back?: () => void
    next?: { label: string; disabled?: boolean; soft?: boolean; run: () => void }
    children: ReactNode
}

export function TestSession({
    layout, index, answered, dirty, skipped, review, edition, profession, description,
    timerString, countdown, back, next, children,
}: Props) {
    const group = layout === "roles"
    const grid = group || layout === "knowledge"
    const kind = grid ? "ts-grid-test ts-" + layout : layout === "binary" || layout === "orientation"
        ? "ts-" + layout : profession ? "ts-single ts-vr-interest" : "ts-single"
    const position = (group ? "Группа " : "Вопрос ") + (index + 1) + " из " + answered.length
    const [guide, setGuide] = useState(false)
    const closeGuide = useCallback(() => setGuide(false), [])
    const session = useQuestionFit(index, grid, closeGuide)
    const lastIndex = useRef(index)
    const lines = description ? [description] : instructions[profession && layout === "rating" ? "vr" : layout]
    // Текущий пропущенный вопрос уже открыт. Счётчик ведёт только к другим пропускам.
    const remaining = skipped ? skipped.size - Number(skipped.has(index)) : 0
    // В группе или вопросе с несколькими ответами уже может быть черновик, хотя шаг ещё не завершён.
    useActiveTest({ title: profession, compact: grid || !!profession, dirty: dirty ?? answered.some(Boolean) })

    useLayoutEffect(() => {
        if (lastIndex.current === index) return
        lastIndex.current = index
        session.current?.querySelector<HTMLElement>("#ts-question")?.focus({ preventScroll: true })
    }, [index, session])

    useEffect(() => {
        const shortcut = (event: KeyboardEvent) => {
            if (event.repeat || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
            if (!/^[0-9]$/.test(event.key) || document.querySelector('[role="dialog"]')) return
            const root = session.current
            if (event.target !== document.body && !root?.contains(event.target as Node) &&
                !(event.target instanceof Element && event.target.closest(".theme-toggle"))) return
            // Цифра активирует тот же элемент, что и щелчок. Правила выбора и блокировки остаются в компоненте ответа.
            const button = root?.querySelector<HTMLElement>('[aria-keyshortcuts="' + event.key + '"]')
            if (!button) return
            event.preventDefault()
            button.click()
        }
        document.addEventListener("keydown", shortcut)
        return () => document.removeEventListener("keydown", shortcut)
    }, [session])

    const progress = <TestProgressBar index={index} answered={answered} skipped={skipped} position={position} />
    const copy = <>
        {lines.map(line => <p key={line}>{line}</p>)}
        {layout === "knowledge" && <p className="ts-keyboard-hint">На клавиатуре используй цифры от 1 до 9. Клавиша 0 выбирает десятый вариант.</p>}
    </>
    return (
        <div className={"ts-page " + kind} data-layout={layout}>
            <div className="ts-session" ref={session}>
                <article className="ts-card ts-sheet" aria-labelledby="ts-position">
                    <div className="ts-status">
                        <div className="ts-counter">
                            <span id="ts-position">{position}</span>
                            {edition && <span className="ts-edition">{edition}</span>}
                            {review && remaining > 0 && (
                                <ActionButton id="ts-missed" variant="text" onClick={review}
                                    aria-label={"Перейти к пропущенному вопросу. Пропущено " + remaining}>
                                    Пропущено {remaining}
                                </ActionButton>
                            )}
                        </div>
                        {grid && progress}
                        {timerString && (
                            <span className="ts-elapsed" title={countdown ? "Оставшееся время" : "Время с начала теста"}>
                                <Icon name="timer" />
                                <span role="timer" aria-label={countdown ? "Осталось времени" : "Прошло времени"}>{timerString}</span>
                            </span>
                        )}
                    </div>
                    {!grid && progress}
                    {children}
                    <div className="ts-footnote" id="ts-actions">
                        <ActionButton tone="soft" icon="arrow-left" id="ts-back" aria-label="Назад"
                            disabled={!back} onClick={back}>Назад</ActionButton>
                        <Modal title="Как отвечать" open={guide} onOpenChange={setGuide} className="ts-guide"
                            trigger={<ActionButton className="ts-help" icon="idea" aria-label="Как отвечать">
                                <span>Как отвечать</span>
                            </ActionButton>}>
                            {copy}
                            {grid && <ModalClose asChild><ActionButton>Понятно</ActionButton></ModalClose>}
                        </Modal>
                        {next && <ActionButton id="ts-next" tone={next.soft ? "soft" : "primary"}
                            icon={next.label === "Завершить" ? "double-check" : "arrow-right"} iconPosition="right"
                            disabled={next.disabled} onClick={event => { if (event.detail <= 1) next.run() }}>
                            {next.label}
                        </ActionButton>}
                    </div>
                </article>
                <aside className="ts-card ts-hint" aria-labelledby="ts-hint-title">
                    <div className="ts-hint-copy">
                        <h2 id="ts-hint-title">Как отвечать</h2>
                        {copy}
                    </div>
                </aside>
            </div>
        </div>
    )
}
