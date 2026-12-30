import * as Dialog from "@radix-ui/react-dialog"
import { useRef, type ReactElement, type ReactNode, type RefObject } from "react"
import { ActionButton } from "../action-button/ActionButton"
import { Icon, type IconName } from "../icon/Icon"
import "./Modal.css"

interface ModalProps {
    title: string
    icon?: IconName
    className?: string
    children: ReactNode
    description?: string
    trigger?: ReactElement
    open?: boolean
    onOpenChange?: (open: boolean) => void
    busy?: boolean
    initialFocusRef?: RefObject<HTMLElement | null>
}

export const ModalClose = Dialog.Close

export function Modal({
    title, icon, className, children, description, trigger, open, onOpenChange, busy = false, initialFocusRef,
}: ModalProps) {
    const returnFocus = useRef<HTMLElement | null>(null)

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
            <Dialog.Portal>
                <Dialog.Overlay className="pv-modal-overlay" />
                <Dialog.Content
                    className={["pv-modal", className].filter(Boolean).join(" ")}
                    {...(!description && { "aria-describedby": undefined })}
                    aria-busy={busy || undefined}
                    onEscapeKeyDown={event => { if (busy) event.preventDefault() }}
                    onInteractOutside={event => { if (busy) event.preventDefault() }}
                    onOpenAutoFocus={event => {
                        const active = document.activeElement
                        returnFocus.current = active instanceof HTMLElement && active !== document.body ? active : null
                        if (initialFocusRef?.current) {
                            event.preventDefault()
                            initialFocusRef.current.focus()
                        }
                    }}
                    onCloseAutoFocus={event => {
                        // При переходе по якорю не прокручиваем страницу обратно к карточке теста.
                        if (returnFocus.current?.isConnected) {
                            event.preventDefault()
                            returnFocus.current.focus({ preventScroll: true })
                        }
                    }}
                >
                    <div className="pv-modal-header">
                        <Dialog.Title className="pv-modal-title">
                            {icon && <Icon name={icon} />}{title}
                        </Dialog.Title>
                        <Dialog.Close asChild>
                            <ActionButton iconOnly icon="close" aria-label="Закрыть" size="sm" tone="soft" disabled={busy} />
                        </Dialog.Close>
                    </div>
                    {description && <Dialog.Description className="pv-modal-description">{description}</Dialog.Description>}
                    {children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
