import { ActionButton } from "../../ui/action-button/ActionButton"
import { Modal } from "../../ui/modal/Modal"
import { useState } from "react"
import { Icon } from "../../ui/icon/Icon"
import { ChangePasswordForm } from "../change-password-form/ChangePasswordForm"
import styles from "../styles/pupilProfile.module.css"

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
