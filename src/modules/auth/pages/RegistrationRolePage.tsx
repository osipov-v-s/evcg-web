import { FC } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../../shared/ui/Button/Button"

type UserType = "schoolboy" | "specialist"

const USER_TYPE = [
    {
        id: "schoolboy" as UserType,
        title: "Школьник",
        description: "Я учусь в школе",
    },
    {
        id: "specialist" as UserType,
        title: "Специалист",
        description: "Я работаю по профессии",
    }
]

const registerRoutes: Record<UserType, string> = { "schoolboy": "/register/pupil", "specialist": "/register/specialist" }

export const RegistrationRolePage: FC = () => {
    const navigate = useNavigate()

    const handleSelectType = (type: UserType) => {
        navigate(registerRoutes[type])
    }

    const handleBackToLoginPage = () => {
        navigate("/login")
    }

    return (
        <div className="auth">
            <div className="auth-container">
                <h2 className="auth-title">Выберите, кем вы являетесь</h2>

                <div className="auth-form-cols">
                    {USER_TYPE.map(({ id, title, description }) => (
                        <button type="button" className="auth-type-item" key={id} onClick={() => handleSelectType(id)}>
                            <p>{title}</p>
                            <span>{description}</span>
                        </button>
                    ))}

                    <div className="auth-actions">
                        <div className="auth-regsiter"><span>Уже есть аккаунт?</span><Button type="button" label="Войти" variant="tertiary" onClick={handleBackToLoginPage} /></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
