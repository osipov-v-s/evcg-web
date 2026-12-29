import { DropdownField } from "../../../../shared/ui/DropdownField/DropdownField"
import { ChangeEvent, FC, useEffect, useMemo, useState } from "react"
import { TextInput } from "../../../../shared/ui/TextInput/TextInput"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { Button } from "../../../../shared/ui/Button/Button"
import { Radio, RadioGroup } from "../../../../shared/ui/Radio/Radio"
import { Gender } from "../../../../shared/types/gender.types"
import { useAuth } from "../../../../app/providers/AuthProvider"
import toast, { Toaster } from "react-hot-toast"
import { Specialist } from "../../../../shared/types/specialist.types"
import { specialistsAPI } from "../../../../shared/api/specialistApi"
import { companyApi } from "../../../../shared/api/companyApi"
import { Company } from "../../../../shared/types/company.types"
import { ChangePasswordForm } from "../ChangePasswordForm/ChangePasswordForm"
import { PageHeader } from "../../../../shared/ui/PageHeader/PageHeader"
import { StatusMessage } from "../../../../shared/ui/StatusMessage/StatusMessage"
import { getApiErrorMessage } from "../../../../shared/api/error"

export const SpecialistProfileForm: FC = () => {
    const { getToken } = useAuth()

    const [specialist, setSpecialist] = useState<Specialist>({
        email: '',
        name: '',
        surname: '',
        patronymic: '',
        contactEmail: '',
        contactPhone: '',
        experience: '',
        jobSatisfaction: '',
        profession: '',
        gender: Gender.MALE
    })

    const [professions, setProfessions] = useState<Array<{ value: string; label: string }>>([])
    const [company, setCompany] = useState<Company>()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)


    useEffect(() => {
        const loadData = async () => {
            try {
                const [specialistData, professionsTemp] = await Promise.all([
                    specialistsAPI.getSpecialistData(getToken()),
                    specialistsAPI.getProfessions()
                ])
                setSpecialist(specialistData)
                setProfessions(professionsTemp.map(profession => ({ value: profession.name, label: profession.name })))
            } catch (err) {
                toast.error(getApiErrorMessage(err, "Ошибка при загрузке профиля"))
            } finally {
                setIsLoading(false)
            }
        }
        const loadCompany = async () => {
            try {
                const companyTemp = await companyApi.getCompanyBySpecialist(getToken())
                setCompany(companyTemp)
            } catch(err) {
                console.error(err)
            }
        }

        loadData()
        loadCompany()
    }, [])

    const jobExperienceOptions = useMemo(() => [
        { value: "менее 1 года", label: "менее 1 года" },
        { value: "1 - 2 года", label: "1 - 2 года" },
        { value: "3 - 4 года", label: "3 - 4 года" },
        { value: "более 4 лет", label: "более 4 лет" }
    ], [])

    const jobSatisfactionOptions = useMemo(() => [
        { value: "Нравится", label: "Нравится" },
        { value: "Скорее нравится", label: "Скорее нравится" },
        { value: "Нейтрально", label: "Нейтрально" },
        { value: "Скорее не нравится", label: "Скорее не нравится" },
        { value: "Не нравится", label: "Не нравится" }
    ], [])

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setSpecialist(prev => ({ ...prev, [name]: value }))
    }

    const updateChoice = (name: "gender" | "experience" | "jobSatisfaction" | "profession", value: string) => {
        setSpecialist(prev => ({ ...prev, [name]: value }))
    }

    const updateData = async () => {
        if (isSaving) return
        try {
            setIsSaving(true)
            const updatedSpecialist = await specialistsAPI.updateSpecialist(getToken(), specialist)
            setSpecialist(updatedSpecialist)
            toast.success("Данные успешно обновлены")

        } catch (err) {
            toast.error(getApiErrorMessage(err, "Возникла ошибка при обновлении профиля"))
        } finally {
            setIsSaving(false)
        }
    }

    if (isLoading) return <StatusMessage variant="loading" message="Загружаем профиль специалиста…" />

 return (
    <>
        <div className="profile-wrapper">
            <div className="profile-container">
                <PageHeader description={company ? `Место работы: ${company.name}` : "Заполните сведения, используемые в референсной модели профессии."} />
                <div className="profile-grid flex-layout">
                    
                    {/* Row 1: Gender + Email */}
                    <div className="profile-row row-2">
                        <div className="profile-card">
                            <h4>Пол</h4>
                            <RadioGroup
                                name="gender"
                                value={specialist.gender}
                                onChange={(value) => updateChoice("gender", value)}
                                direction="row">
                                <Radio radioLabel="Мужской" radioValue={Gender.MALE} />
                                <Radio radioLabel="Женский" radioValue={Gender.FEMALE} />
                            </RadioGroup>
                        </div>

                        <div className="profile-card">
                            <h4>Логин / Электронная почта</h4>
                            <TextInput
                                name="email"
                                inputIcon={<Icon name="profile" />}
                                inputPlaceholder="example@mail.ru"
                                inputValue={specialist?.email}
                                isDisabled={true}
                            />
                        </div>
                    </div>

                    {/* Row 2: Full Name */}
                    <div className="profile-card row-full">
                        <div className="name-fields">
                            <div>
                                <h4>Фамилия</h4>
                                <TextInput
                                    name="surname"
                                    inputIcon={<Icon name="edit-user" />}
                                    inputPlaceholder="Иванов"
                                    inputValue={specialist.surname}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <h4>Имя</h4>
                                <TextInput
                                    name="name"
                                    inputPlaceholder="Иван"
                                    inputValue={specialist.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <h4>Отчество</h4>
                                <TextInput
                                    name="patronymic"
                                    inputPlaceholder="Иванович"
                                    inputValue={specialist.patronymic}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Row 3: Contacts */}
                    <div className="profile-row row-2">
                        <div className="profile-card">
                            <h4>Почта для контакта</h4>
                            <TextInput
                                name="contactEmail"
                                inputIcon={<Icon name="mail" />}
                                inputPlaceholder="example@mail.ru"
                                inputValue={specialist.contactEmail}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="profile-card">
                            <h4>Номер телефона</h4>
                            <TextInput
                                name="contactPhone"
                                inputIcon={<Icon name="phone" />}
                                inputPlaceholder="+7"
                                inputValue={specialist.contactPhone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Row 4: Experience, Satisfaction, Profession */}
                    <div className="profile-row row-3">
                        <div className="profile-card">
                            <DropdownField
                                name="experience"
                                label="Опыт работы"
                                placeholder="Выберите"
                                options={[{ value: "", label: "Не указано" }, ...jobExperienceOptions]}
                                value={specialist.experience || ""}
                                disabled={isSaving}
                                onChange={value => updateChoice("experience", value)}
                            />
                        </div>
                        <div className="profile-card">
                            <DropdownField
                                name="jobSatisfaction"
                                label="Насколько вы довольны работой"
                                placeholder="Выберите"
                                options={[{ value: "", label: "Не указано" }, ...jobSatisfactionOptions]}
                                value={specialist.jobSatisfaction || ""}
                                disabled={isSaving}
                                onChange={value => updateChoice("jobSatisfaction", value)}
                            />
                        </div>
                        <div className="profile-card">
                            <DropdownField
                                name="profession"
                                label="Ваша профессия"
                                placeholder="Выберите"
                                searchable
                                searchPlaceholder="Введите название профессии"
                                emptyText="Нет доступных профессий"
                                options={specialist.profession ? [{ value: "", label: "Не указано" }, ...professions] : professions}
                                value={specialist.profession || ""}
                                disabled={isSaving}
                                onChange={value => updateChoice("profession", value)}
                            />
                        </div>
                    </div>

                    {/* Row 5: Actions */}
                    <div className="profile-card">
                        <div className="flex flex-col gap-4">
                            <Button 
                                label={isSaving ? "Сохраняем…" : "Сохранить"}
                                icon={<Icon name="double-check" />} 
                                onClick={updateData} 
                                disabled={isSaving}
                                className="w-full flex justify-center"
                            />
                        </div>
                        
                    </div>
                    <ChangePasswordForm />
                </div>
            </div>
        </div>
        <Toaster />
    </>
)
}
