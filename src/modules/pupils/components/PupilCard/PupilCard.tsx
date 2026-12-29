import { Icon } from "../../../../shared/ui/Icon/Icon"
import { PupilResponse } from "../../types/pupil.types"
import { Button } from "../../../../shared/ui/Button/Button"
import style from "../../styles/PupilsList.module.css"
import { ReactNode } from "react"
import toast from "react-hot-toast"
import { authApi } from "../../../auth/api/legacyAuthApi"
import { useAuth } from "../../../../app/providers/AuthProvider"
interface PupilCardProps {
    pupil: PupilResponse
    actions?: ReactNode
}

export const PupilCard = ({pupil, actions} : PupilCardProps) => {
    const {getToken} = useAuth()
    const fullName = [pupil.pupilDTO?.surname, pupil.pupilDTO?.name, pupil.pupilDTO?.patronymic]
                    .filter(Boolean)
                    .join(" ") || "ФИО не заполнено"
    const classInfo = pupil.pupilDTO?.classNumber ? `${pupil.pupilDTO.classNumber}${pupil.pupilDTO.classLabel}` : '--'
    const resetAccountPassword = async (pupilId: number | undefined) => {
        if (!pupilId) {
            throw new Error("Не получилось найти студента")
        }
        try {
            const response = await authApi.resetPasswordByPupilId(getToken(), pupilId)
            toast.success(`Новый пароль студента ${fullName}: 123123`)
        } catch(err) {
            console.log(err)
            toast.error(`Не удалось сбросить пароль ${err}`)
        }
    }
    return (
        <div className="base-card">
            <div className="card-title">
                
                <p>{fullName} <span style={{fontSize: '0.9rem', color: 'var(--text-secondary-color)'}}>({classInfo})</span></p>
                <button type="button" aria-label="Сбросить пароль" onClick={() => resetAccountPassword(pupil.pupilDTO.id)}>
                    <Icon name="key" color="var(--error-color-500)" />
                </button>
            </div>
            <div className="info-row">
                <span className="info-label">Почта:</span>
                <span>{pupil.email || '--'}</span>
            </div>
            <div className="info-row">
                <span className="info-label">Организация:</span>
                <span>{pupil.pupilDTO?.school || '--'}</span>
            </div>
            <div className="info-row">
                <span className="info-label">
                    Дата регистрации:
                </span>
                <span>{pupil.pupilDTO?.createdAt || '--'}</span>
            </div>
            <div className="info-row">
                <span className="info-label">Пол:</span>
                <span>{pupil.pupilDTO?.gender === "MALE" ? "Мужской" : pupil.pupilDTO?.gender === "FEMALE" ? "Женский" : "—"}</span>
            </div>
            {actions && <div className="card-actions">{actions}</div>}
        </div>
    )
}
