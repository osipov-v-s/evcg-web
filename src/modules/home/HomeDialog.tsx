import type { ReactElement, ReactNode } from "react"
import type { IconName } from "../ui/icon/Icon"
import { Modal } from "../ui/modal/Modal"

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
