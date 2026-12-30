import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import { useState, type FormEvent } from "react"
import toast from "react-hot-toast"
import { useProfile } from "../../../../app/providers/ProfileProvider"
import { getApiErrorMessage } from "../../../../shared/api/error"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import type { PupilDTO } from "../../../pupils/types/pupil.types"
import { createDraft, validateProfile, type ProfileDraft } from "../../model/pupilProfile"
import { ProfileIdentity } from "../ProfileIdentity/ProfileIdentity"
import { PersonalDetails } from "../PersonalDetails/PersonalDetails"
import { EducationDetails } from "../EducationDetails/EducationDetails"
import { PasswordDialog } from "../PasswordDialog/PasswordDialog"
import styles from "../../styles/pupilProfile.module.css"

interface Props {
    pupil: PupilDTO | null
    required: boolean
}

export function PupilProfileForm({ pupil, required }: Props) {
    const { save } = useProfile()
    const [draft, setDraft] = useState(() => createDraft(pupil))
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")

    function update(changes: Partial<ProfileDraft>) {
        setDraft(previous => ({ ...previous, ...changes }))
        setError("")
    }

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (saving) return
        const result = validateProfile(draft)
        if ("error" in result) {
            setError(result.error)
            toast.error(result.error)
            return
        }
        setSaving(true)
        setError("")
        try {
            const saved = await save(result.data)
            setDraft(createDraft(saved))
            toast.success(required ? "Профиль сохранён. Теперь тебе доступны все разделы!" : "Изменения сохранены")
        } catch (reason) {
            const message = getApiErrorMessage(reason, "Не удалось сохранить профиль. Попробуй ещё раз.")
            setError(message)
            toast.error(message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <form className={styles.grid} onSubmit={submit} aria-busy={saving}>
            {required && (
                <p className={styles.notice} role="status">
                    <Icon name="alert" />
                    При первом входе заполни профиль и нажми «Сохранить изменения». Пока тебе доступны только главная страница и профиль.
                </p>
            )}
            <ProfileIdentity gender={draft.gender} onChange={gender => update({ gender })} disabled={saving} />
            <PersonalDetails draft={draft} update={update} disabled={saving} />
            <EducationDetails draft={draft} update={update} disabled={saving} />
            <PasswordDialog />
            <ActionButton type="submit" className={styles.save} icon="check"
                isLoading={saving} loadingText="Сохраняем…">
                Сохранить изменения
            </ActionButton>
            {error && <p className={styles.error} role="alert">{error}</p>}
        </form>
    )
}
