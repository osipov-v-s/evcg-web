import { Modal } from "../../../../shared/ui/Modal/Modal"
import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import { InputField } from "../../../../shared/ui/InputField/InputField"
import { useState } from "react";
import { useAuth } from "../../../../app/providers/AuthProvider";
import toast from "react-hot-toast";
import { companyApi } from "../../../../shared/api/companyApi";
import { Company } from "../../../../shared/types/company.types";

export const CompanyDialog = ({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) => {
    const { getToken } = useAuth()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState<Company>({
        name: '',
        inn: '',
        ogrn: '',
        address: '',
        phone: '',
        email: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const validateForm = (): boolean => {
        if (!formData.name.trim()) {
            toast.error('Название компании обязательно')
            return false
        }
        return true
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (isSubmitting || !validateForm()) return

        try {
            setIsSubmitting(true)
            await companyApi.createCompany(getToken(), formData)
            onSuccess()
        } catch (error: any) {
            const message = error.response?.data || 'Ошибка при создании компании'
            toast.error(message)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Modal open icon="briefcase" title="Создание компании" busy={isSubmitting}
            onOpenChange={next => { if (!next) onClose() }}>
            <form className="pv-modal-form" onSubmit={handleSubmit}>
                <fieldset className="pv-modal-fields" disabled={isSubmitting}>
                    <InputField label="Название компании *" name="name" required placeholder="ООО Горная Компания"
                        value={formData.name} onChange={handleChange} />
                    <InputField label="ИНН" name="inn" placeholder="1234567890"
                        value={formData.inn} onChange={handleChange} />
                    <InputField label="ОГРН" name="ogrn" placeholder="1123456789012"
                        value={formData.ogrn} onChange={handleChange} />
                    <InputField label="Адрес" name="address" placeholder="г. Москва, ул. Горная, д. 1"
                        value={formData.address} onChange={handleChange} />
                    <InputField label="Телефон" name="phone" type="tel" placeholder="+74991234567"
                        value={formData.phone} onChange={handleChange} />
                    <InputField label="Email" name="email" type="email" placeholder="info@company.com"
                        value={formData.email} onChange={handleChange} />
                </fieldset>
                <div className="pv-modal-actions">
                    <ActionButton tone="soft" onClick={onClose} disabled={isSubmitting}>Отмена</ActionButton>
                    <ActionButton type="submit" isLoading={isSubmitting} loadingText="Создание…">
                        Создать компанию
                    </ActionButton>
                </div>
            </form>
        </Modal>
    )
}
