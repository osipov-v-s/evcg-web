import { useState } from "react"
import { AccountForm } from "../../../types/account.types"
import toast from "react-hot-toast"
import { specialistsAPI } from "../../../api/specialistApi"
import { Specialist } from "../../../types/specialist.types"
import { LegacyRegistrationForm } from "./LegacyRegistrationForm"
import { useNavigate } from "react-router-dom"
import { authApi } from "../../../api/authApi"
import { useAuth } from "../../../hooks/useAuth"

export const LegacyPupilRegistrationPage = () => {
    const {login, setRoles} = useAuth()
    const navigate = useNavigate()
    const [accountData, setAccountData] = useState<AccountForm>({email : "", password : "", repeatPassword : ""})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const credentials = { email: accountData.email, password: accountData.password }
    const registration = async () => {
        if (isSubmitting) return
        try {
            setIsSubmitting(true)
            await authApi.register(credentials)
            toast.success("Вы успешно зарегистрировались")
            //trying to auth user after success registration
            await authentificate()
            navigate("/profile")
        } catch(err) {
            console.error(err)
            toast.error("Возникла ошибка при регистрации")
        } finally {
            setIsSubmitting(false)
        }
    }
    const authentificate = async () => {
        if (!accountData) return
        const token = await authApi.login(credentials)
        const roles = await authApi.getRoles(token)
        login(token)
        setRoles(roles)
    }

    return (<>
        <LegacyRegistrationForm account={accountData} setAccount={setAccountData} 
        handleBack={() => navigate(-1)} userType={"Школьник"} handleRegistration={registration} isSubmitting={isSubmitting}/>
    </>)
}
