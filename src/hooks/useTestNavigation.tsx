import { useCallback, useLayoutEffect, useState } from "react"
import { type ActiveTest } from "../store/contexts/ActiveTestContext"
import { ActionButton } from "../modules/ui/action-button/ActionButton"
import { Modal, ModalClose } from "../modules/ui/modal/Modal"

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
