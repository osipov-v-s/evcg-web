import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { educationApi } from "../../../pupils/api/educationApi"
import { getApiErrorMessage } from "../../../../shared/api/error"
import { Curator } from "../../../pupils/types/education.types"
import { useAuth } from "../../../../app/providers/AuthProvider"
import { PageHeader } from "../../../../shared/ui/PageHeader/PageHeader"
import { StatusMessage } from "../../../../shared/ui/StatusMessage/StatusMessage"
import { ChangePasswordForm } from "../ChangePasswordForm/ChangePasswordForm"
import "../../styles/profile.css"

export const CuratorProfileForm = () => {
    const {getToken} = useAuth()
    const [curator, setCurator] = useState<Curator>()

    useEffect(() => {
        educationApi.getCuratorProfile(getToken()).then(setCurator)
            .catch(error => toast.error(getApiErrorMessage(error, "Не удалось загрузить профиль")))
    }, [getToken])

    if (!curator) return <StatusMessage variant="loading" message="Загружаем профиль куратора…" />

    return <div className="profile-wrapper">
        <div className="profile-container">
            <PageHeader description="Организация назначается администратором и доступна только для чтения." />
            <div className="profile-grid flex-layout">
                <section className="profile-card row-full">
                    <h4>ФИО</h4>
                    <p>{curator.surname} {curator.name} {curator.patronymic || ""}</p>
                </section>
                <div className="profile-row row-2">
                    <section className="profile-card"><h4>Email аккаунта</h4><p>{curator.email}</p></section>
                    <section className="profile-card"><h4>Образовательная организация</h4><p>{curator.school.name}</p><small>{curator.school.address || "Адрес не указан"}</small></section>
                </div>
                <ChangePasswordForm />
            </div>
        </div>
    </div>
}
