import type { ReactElement, ReactNode } from "react"
import type { IconName } from "../../../shared/ui/Icon/Icon"
import { Modal } from "../../../shared/ui/Modal/Modal"

interface HomeDialogProps {
    trigger: ReactElement
    icon: IconName
    title: string
    children: ReactNode
}

export function HomeDialog({ children, ...props }: HomeDialogProps) {
    return (
        <Modal {...props}>
            <div className="pv-home-dialog">{children}</div>
        </Modal>
    )
}
