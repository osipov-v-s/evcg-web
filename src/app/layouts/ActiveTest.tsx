import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useState } from "react"
import { ActionButton } from "../../shared/ui/ActionButton/ActionButton"
import { Modal, ModalClose } from "../../shared/ui/Modal/Modal"

interface ActiveTest {
    title?: string
    compact: boolean
    dirty: boolean
}

export const ActiveTestContext = createContext<(test: ActiveTest | null) => void>(() => {})
export const ConfirmLeaveContext = createContext<(action: () => void) => void>(action => action())

// Интро, выбор формы и результаты остаются в обычной раскладке.
export function useActiveTest({ title, compact, dirty }: ActiveTest) {
    const setTest = useContext(ActiveTestContext)
    useLayoutEffect(() => {
        setTest({ title, compact, dirty })
        return () => setTest(null)
    }, [setTest, title, compact, dirty])

    useEffect(() => {
        if (!dirty) return
        const warn = (event: BeforeUnloadEvent) => {
            event.preventDefault()
            event.returnValue = true
        }
        window.addEventListener("beforeunload", warn)
        return () => window.removeEventListener("beforeunload", warn)
    }, [dirty])
}

export function useTestNavigation() {
    const [test, setTest] = useState<ActiveTest | null>(null)
    const [pending, setPending] = useState<() => void>()
    const dirty = test?.dirty
    const confirmLeave = useCallback((action: () => void) => {
        if (dirty) setPending(() => action)
        else action()
    }, [dirty])

    // Таймер может закончиться, пока открыто подтверждение выхода.
    useLayoutEffect(() => {
        if (!dirty) setPending(undefined)
    }, [dirty])

    const dialog = pending && dirty && (
        <Modal title="Выйти из теста?" icon="logout" open
            description="Ответы не сохранятся. Если вернёшься, придётся начать заново."
            onOpenChange={open => { if (!open) setPending(undefined) }}>
            <div className="pv-modal-actions">
                <ModalClose asChild><ActionButton>Продолжить тест</ActionButton></ModalClose>
                <ActionButton tone="soft" onClick={() => {
                    setPending(undefined)
                    pending()
                }}>Выйти</ActionButton>
            </div>
        </Modal>
    )

    return { test, setTest, confirmLeave, dialog }
}
