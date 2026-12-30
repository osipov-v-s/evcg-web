import "../styles/auth.css"

import { FC, FormEvent, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../../app/providers/AuthProvider"
import { buildCredentials, detectAuthMode, hasErrors, LoginFormErrors, validateLoginForm } from "../lib/authValidation"
import { authApi } from "../api/authApi"
import { parseApiError } from "../lib/apiError"
import { notifyError } from "../../../shared/lib/notify"
import { Button } from "../../../shared/ui/Button/Button"
import { Icon } from "../../../shared/ui/Icon/Icon"
import { FormField } from "../../../shared/ui/FormField/FormField"

type LoginField = "identifier" | "password"

export const LoginPage: FC = () => {
    const navigate = useNavigate()
    const { login, setRoles } = useAuth()
    const [formData, setFormData] = useState<Record<LoginField, string>>({
        identifier: "",
        password: "",
    })
    const [errors, setErrors] = useState<LoginFormErrors>({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const submittingRef = useRef(false)

    const updateField = (field: LoginField) => (value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        setErrors(prev => {
            if (!prev[field]) return prev
            const next = { ...prev }
            delete next[field]
            return next
        })
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        if (submittingRef.current) return

        const validationsErrors = validateLoginForm(formData)
        if (hasErrors(validationsErrors)) {
            setErrors(validationsErrors)
            return
        }

        const identifier = formData.identifier.trim()
        const mode = detectAuthMode(identifier)

        try {
            submittingRef.current = true
            setIsSubmitting(true)
            setErrors({})

            const token = await authApi.login(buildCredentials(mode, identifier, formData.password))
            const roles = await authApi.getRoles(token)

            login(token)
            setRoles(roles)

            navigate("/profile", { replace: true })

        } catch (error) {
            console.error("Login failed:", error)
            const parsed = parseApiError(error, { action: "login", mode })
            notifyError(parsed.message)
            setErrors(parsed.fieldErrors)

        } finally {
            submittingRef.current = false
            setIsSubmitting(false)
        }
    }

    const handleBackToRegisterPage = () => {
        navigate("/register")
    }

    return (
        <div className="auth">
            <div className="auth-container">
                <h2 className="auth-title">Добро пожаловать!</h2>

                <form className="auth-form-cols" onSubmit={handleSubmit} noValidate>
                    <FormField inputLabel={"Электронная почта или Логин"}
                        inputIcon={<Icon name="profile" />}
                        inputPlaceholder={"example@mail.ru или Логин"}
                        name="identifier"
                        autoComplete="username"
                        inputValue={formData.identifier}
                        error={errors.identifier}
                        inputOnChange={updateField("identifier")} />

                    <FormField inputLabel={"Пароль"}
                        inputIcon={<Icon name="key" />}
                        inputPlaceholder={"Пароль"}
                        inputType={"password"}
                        name="password"
                        autoComplete="current-password"
                        isPassword={true}
                        inputValue={formData.password}
                        error={errors.password}
                        inputOnChange={updateField("password")} />

                    <div className="auth-actions">
                        <Button type="submit" disabled={isSubmitting} label={isSubmitting ? "Входим…" : "Войти"} icon={<Icon name="login" />} />
                        <div className="auth-regsiter"><span>Нет аккаунта?</span><Button type="button" variant="tertiary" label="Создать аккаунт" disabled={isSubmitting} onClick={handleBackToRegisterPage} icon={<Icon name="add-user" />} /></div>
                    </div>
                </form>
            </div>
        </div>
    )
}
