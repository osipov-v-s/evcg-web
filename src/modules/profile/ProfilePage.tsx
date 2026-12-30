import { useProfile } from "../../hooks/useProfile"
import { StatusMessage } from "../ui/status-message/StatusMessage"
import { useAuth } from "../../hooks/useAuth"
import { ROLES } from "../../types/role.types"
import { PupilProfileForm } from "./pupil-profile-form/PupilProfileForm"
import { SpecialistProfileForm } from "./specialist-profile-form/SpecialistProfileForm"
import { CuratorProfileForm } from "./curator-profile-form/CuratorProfileForm"

export const ProfilePage = () => {

    const { getRoles } = useAuth()

    const { state, retry } = useProfile()
    if (state.status === "loading") {
        return <StatusMessage variant="loading" title="Загружаем профиль" message="Подожди немного…" />
    }
    if (state.status === "error") {
        return <StatusMessage variant="error" title="Не удалось загрузить профиль"
            message="Проверь подключение к интернету и попробуй ещё раз."
            actionText="Повторить" onAction={retry} />
    }
    if (state.status === "required" || state.status === "complete") {
        return <PupilProfileForm pupil={state.pupil} required={state.status === "required"} />
    }

    if (getRoles()?.find(role => role.name === ROLES.SPECIALIST))
        return (<SpecialistProfileForm />)

    if (getRoles()?.find(role => role.name === ROLES.CURATOR))
        return (<CuratorProfileForm />)

    return <p>Для этой роли профиль редактируется администратором организации.</p>
}
