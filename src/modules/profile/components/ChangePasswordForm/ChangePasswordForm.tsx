import { InputField } from "../../../../shared/ui/InputField/InputField"
import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import { useState } from "react"
import { useAuth } from "../../../../app/providers/AuthProvider"
import { TextInput } from "../../../../shared/ui/TextInput/TextInput"
import toast from "react-hot-toast"
import { Button } from "../../../../shared/ui/Button/Button"
import { authApi } from "../../../auth/api/legacyAuthApi"

interface ChangePasswordFormProps {
    onSuccess?: () => void
    onBusyChange?: (busy: boolean) => void
}

export const ChangePasswordForm = ({ onSuccess, onBusyChange }: ChangePasswordFormProps) => {
    const {getToken} = useAuth()
    const [password, setPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [mismatch, setMismatch] = useState(false)
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        e.stopPropagation()
        
        // Validation
        if (!password || !repeatPassword) {
            toast.error("Введите пароль и повторите его")
            return
        }
        if (password.length < 6) {
            toast.error("Длина пароля должна быть не менее 6 символов")
            return
        }
        if (password !== repeatPassword) {
            if (onSuccess) setMismatch(true)
            else toast.error("Пароли не совпадают")
            return
        }
        
        if (isSubmitting) return
        try {
            setIsSubmitting(true)
            onBusyChange?.(true)
            await authApi.updatePassword(getToken(), password)
            toast.success("Пароль успешно изменен")
            setPassword("")
            setRepeatPassword("")
            onSuccess?.()
        } catch(err) {
            toast.error("Возникла ошибка при смене пароля")
        } finally {
            setIsSubmitting(false)
            onBusyChange?.(false)
        }

    }
    
    if (onSuccess) {
        return (
            <form className="pv-modal-form" onSubmit={handleSubmit}>
                <fieldset className="pv-modal-fields" disabled={isSubmitting}>
                    <InputField type="password" label="Новый пароль" autoComplete="new-password"
                        minLength={6} required placeholder="Не меньше 6 символов" value={password}
                        onChange={event => {
                            setPassword(event.target.value)
                            setMismatch(false)
                        }} />
                    <InputField type="password" label="Повтори пароль" autoComplete="new-password"
                        minLength={6} required placeholder="Введи пароль ещё раз" value={repeatPassword}
                        error={mismatch ? "Пароли не совпадают" : undefined}
                        onChange={event => {
                            setRepeatPassword(event.target.value)
                            setMismatch(false)
                        }} />
                </fieldset>
                <ActionButton type="submit" fullWidth
                    isLoading={isSubmitting} loadingText="Изменяем…">
                    Сменить пароль
                </ActionButton>
            </form>
        )
    }

    return (
        <div className="profile-card">
            <h4>Смена пароля</h4>
            <form onSubmit={handleSubmit}>
                <div className="password-fields">
                    <TextInput
                        name="password"
                        inputPlaceholder="Пароль"
                        inputValue={password}
                        inputType="password"
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                    <TextInput
                        name="repeatPassword"
                        inputPlaceholder="Повторите пароль"
                        inputValue={repeatPassword}
                        inputType="password"
                        onChange={(e) => setRepeatPassword(e.target.value)} 
                    />
                </div>
                <Button disabled={isSubmitting} label={isSubmitting ? "Изменяем…" : "Изменить пароль"} type="submit" />
            </form>
        </div>
    )
}
