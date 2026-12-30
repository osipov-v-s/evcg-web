import { FC, useState } from "react"
import { useNavigate } from "react-router-dom"
import { specialistsAPI } from "../../api/specialistApi"
import { AuthCredentials, toAccountPayload } from "../../types/authCredentials.types"
import { Gender } from "../../types/gender.types"
import { Specialist } from "../../types/specialist.types"
import { RegistrationForm } from "./registration-form/RegistrationForm"

export const SpecialistRegistrationPage: FC = () => {
    const navigate = useNavigate()
    const [specialistData, setSpecialistData] = useState<Specialist>({
        email: "", contactEmail: "", name: "", surname: "", patronymic: "",
        contactPhone: "", experience: "", jobSatisfaction: "", profession: "", gender: Gender.MALE
    })

    const register = async (credentials: AuthCredentials) => {
        await specialistsAPI.specialistRegister({
            account: toAccountPayload(credentials),
            specialist: specialistData,
        })
    }

    return (
        <RegistrationForm
            userType="specialist"
            onSubmit={register}
            onSuccess={() => navigate("/login")} />
    )
}