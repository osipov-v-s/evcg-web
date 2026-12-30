import { useProfile } from "../../../app/providers/ProfileProvider"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { useAuth } from "../../../app/providers/AuthProvider"
import { ROLES } from "../../../shared/types/role.types"
import { PupilProfileForm } from "../components/PupilProfileForm/PupilProfileForm"
import { SpecialistProfileForm } from "../components/SpecialistProfileForm/SpecialistProfileForm"
import { CuratorProfileForm } from "../components/CuratorProfileForm/CuratorProfileForm"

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
