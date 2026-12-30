import { useRef } from "react"
import { ActionButton } from "../action-button/ActionButton"
import { Modal, ModalClose } from "../modal/Modal"

interface ConfirmDialogProps {
    open: boolean
    title: string
    message: string
    error?: string
    confirmLabel?: string
    busy?: boolean
    onConfirm: () => void
    onClose: () => void
}

export const ConfirmDialog = ({
    open,
    title,
    message,
    error,
    confirmLabel = "Подтвердить",
    busy = false,
    onConfirm,
    onClose
}: ConfirmDialogProps) => {
    const cancelRef = useRef<HTMLButtonElement>(null)

    return (
        <Modal
            open={open}
            onOpenChange={next => { if (!next) onClose() }}
            title={title}
            description={message}
            icon="alert"
            initialFocusRef={cancelRef}
            busy={busy}
        >
            {error && <p className="pv-modal-error" role="alert">{error}</p>}
            <div className="pv-modal-actions">
                <ModalClose asChild>
                    <ActionButton ref={cancelRef} tone="soft" disabled={busy}>Отмена</ActionButton>
                </ModalClose>
                <ActionButton color="var(--danger-text)" textColor="var(--primary-color)"
                    onClick={onConfirm} isLoading={busy} loadingText="Выполняется…">
                    {confirmLabel}
                </ActionButton>
            </div>
        </Modal>
    )
}
