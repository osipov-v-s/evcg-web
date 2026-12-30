import { FC } from "react"
import { useNavigate } from "react-router-dom"
import { authApi } from "../../api/authApi"
import { AuthCredentials } from "../../types/authCredentials.types"
import { RegistrationForm } from "./registration-form/RegistrationForm"

export const PupilRegistrationPage: FC = () => {
    const navigate = useNavigate()

    const register = async (credentials: AuthCredentials) => {
        await authApi.register(credentials)
    }

    return (
        <RegistrationForm
            userType="schoolboy"
            onSubmit={register}
            onSuccess={() => navigate("/login")} />
    )
}