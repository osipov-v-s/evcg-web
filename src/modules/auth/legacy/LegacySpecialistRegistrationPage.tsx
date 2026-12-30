import { useState } from "react"
import { AccountForm } from "../../../shared/types/account.types"
import toast from "react-hot-toast"
import { specialistsAPI } from "../../../shared/api/specialistApi"
import { Specialist } from "../../../shared/types/specialist.types"
import { LegacyRegistrationForm } from "./LegacyRegistrationForm"
import { useNavigate } from "react-router-dom"
import { Gender } from "../../../shared/types/gender.types"

export const LegacySpecialistRegistrationPage = () => {
    const navigate = useNavigate()
    const [accountData, setAccountData] = useState<AccountForm>({email : "", password : "", repeatPassword : ""})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [specialistData, setSpecialistData] = useState<Specialist>({email: "", contactEmail: "", name: "", surname: "", patronymic: "", 
        contactPhone: "", experience: "", jobSatisfaction: "", profession: "", gender: Gender.MALE})
    const registration = async () => {
        if (isSubmitting) return
        try {
            setIsSubmitting(true)
            await specialistsAPI.specialistRegister({
                account: {email: accountData.email, password: accountData.password}, 
                specialist: specialistData})
            toast.success("Вы успешно зарегистрировались")
            navigate("/login")
        } catch(err) {
            console.error(err)
            toast.error("Возникла ошибка при регистрации")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (<>
        <LegacyRegistrationForm account={accountData} setAccount={setAccountData} 
        handleBack={() => navigate(-1)} userType={"Специалист"} handleRegistration={registration} isSubmitting={isSubmitting}/>
    </>)
}
