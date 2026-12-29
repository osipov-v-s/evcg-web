import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import { Modal } from "../../../../shared/ui/Modal/Modal"
import { useState } from "react"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { ChangePasswordForm } from "../ChangePasswordForm/ChangePasswordForm"
import styles from "../../styles/pupilProfile.module.css"

export function PasswordDialog() {
    const [open, setOpen] = useState(false)
    const [busy, setBusy] = useState(false)
    return (
        <Modal
            open={open}
            busy={busy}
            onOpenChange={setOpen}
            icon="key"
            title="Смена пароля"
            trigger={
                <ActionButton className={styles.security} tone="surface" fullWidth icon="chevron-right" iconPosition="right">
                    <span className={styles.tile}><Icon name="key" /></span>
                    Сменить пароль
                </ActionButton>
            }
        >
            <ChangePasswordForm onSuccess={() => setOpen(false)} onBusyChange={setBusy} />
        </Modal>
    )
}
