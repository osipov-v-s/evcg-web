import { Icon } from "../../../shared/ui/Icon/Icon"
import { ChangeEvent, Dispatch, FormEvent, SetStateAction, useState } from "react"
import { TextInput } from "../../../shared/ui/TextInput/TextInput";
import { Button } from "../../../shared/ui/Button/Button"
import toast, { Toaster } from "react-hot-toast"
import { AccountForm } from "../../../shared/types/account.types";
import { Checkbox } from "../../../shared/ui/Checkbox/Checkbox";

type UserType = "Школьник" | "Специалист" | "Эксперт"
interface LegacyRegistrationFormProps {
    userType: UserType
    account: AccountForm
    setAccount: Dispatch<SetStateAction<AccountForm>>
    handleRegistration: () => void
    handleBack: () => void
    isSubmitting?: boolean
}
export const LegacyRegistrationForm = ({ userType, account, setAccount, handleRegistration, handleBack, isSubmitting = false }: LegacyRegistrationFormProps) => {
    const [privacyPoliceChecked, setPrivacyPoliceChecked] = useState(false)
    const [userAgreementChecked, setUserAgreementChecked] = useState(false)

    const updateField = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setAccount(prev => ({ ...prev, [name]: value }))
    }
    const startRegistration = (event: FormEvent) => {
        event.preventDefault()
        if (isSubmitting) return
        if (account.email === "" || account.password === "" || account.repeatPassword == "") {
            toast.error("Заполните все поля")
            return
        }
        if (account.password !== account.repeatPassword) {
            toast.error("Пароли не совпадают")
            return
        }
        if (!privacyPoliceChecked || !userAgreementChecked) {
            toast.error("Пожалуйста подтвердите согласие")
            return
        }
        handleRegistration()
    }
    return (<>
        <form className="auth-container" onSubmit={startRegistration}>
            <div className="registration-container">
                <div className="registration-header">
                    <div className="registration-icon"><Icon name="education" /></div>
                    <h2>Регистрация</h2>
                    <span>Заполните электронную почту и пароль</span>
                </div>

                <div className="registrarion-form-cols">
                    <div className="registration-form-row">
                        <TextInput inputLabel={"Электронная почта"}
                            inputIcon={<Icon name="mail" />}
                            inputPlaceholder={"example@gmail.com"}
                            inputValue={account.email}
                            name="email"
                            autoComplete="email"
                            onChange={(e) => updateField(e)} />
                    </div>

                    <div className="registration-form-row">
                        <TextInput inputLabel={"Пароль"}
                            inputIcon={<Icon name="key" />}
                            inputType={"password"}
                            isPassword={true}
                            inputValue={account.password}
                            name="password"
                            autoComplete="new-password"
                            onChange={(e) => updateField(e)} />

                        <TextInput inputLabel={"Повторите пароль"}
                            inputIcon={<Icon name="repeat" />}
                            inputType={"password"}
                            isPassword={true}
                            inputValue={account.repeatPassword}
                            name="repeatPassword"
                            autoComplete="new-password"
                            onChange={(e) => updateField(e)} />
                    </div>

                    <div className="registration-form-row">
                        <Checkbox
                            checked={privacyPoliceChecked}
                            onChange={(e) => setPrivacyPoliceChecked(e.target.checked)}
                            label={<>
                                Я согласен с{" "}
                                <a
                                    href="/documents/privacy_profivector.docx"
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}>
                                    политикой конфиденциальности
                                </a>
                            </>} />

                        <Checkbox
                            checked={userAgreementChecked}
                            onChange={(e) => setUserAgreementChecked(e.target.checked)}
                            label={<>
                                Я согласен с{" "}
                                <a
                                    href="/documents/user_agreement_profivector.docx"
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}>
                                    пользовательским соглашением
                                </a>
                            </>} />
                    </div>

                    <div className="registration-form-row">
                        <Button type="submit" disabled={isSubmitting} label={isSubmitting ? "Регистрируем…" : "Зарегистрироваться"} icon={<Icon name="double-check" />} />
                        <Button type="button" disabled={isSubmitting} label="Назад" variant="tertiary" onClick={handleBack} icon={<Icon name="arrow-left" />} />
                    </div>
                </div>
            </div>
        </form>
        <Toaster />
    </>)
}
