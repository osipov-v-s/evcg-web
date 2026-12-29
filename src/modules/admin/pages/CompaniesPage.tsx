import { useEffect, useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import { Icon } from "../../../shared/ui/Icon/Icon"
import { companyApi } from "../../../shared/api/companyApi"
import { useAuth } from "../../../app/providers/AuthProvider"
import { Company } from "../../../shared/types/company.types"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { CompanyCard } from "../components/companies/CompanyCard"
import { CompanyDialog } from "../components/companies/CompanyDialog"

export const CompaniesPage = () => {
    const { getToken } = useAuth()
    const [companies, setCompanies] = useState<Company[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [showCompanyForm, setShowCompanyForm] = useState(false)

    const loadCompanies = async () => {
        try {
            setIsLoading(true)
            setCompanies(await companyApi.getCompanies(getToken()))
        } catch (error) {
            console.error(error)
            toast.error("Ошибка при загрузке компаний")
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => { loadCompanies() }, [])

    if (isLoading)
        return <div className="admin-list-wrapper center"><StatusMessage variant="loading" /></div>

    return (
        <div className="admin-list-wrapper scroll-y">
            <div className="list-header">
                <div>
                    <p>Справочник мест работы для референсных профилей профессий.</p>
                </div>
                <button className="add-btn" onClick={() => setShowCompanyForm(true)}>
                    <Icon name="plus" /> Добавить организацию
                </button>
            </div>
            {companies.length === 0
                ? <StatusMessage variant="empty" title="Нет организаций" message="Добавьте информационную карточку организации." />
                : <div className="cards-container">{companies.map(company => <CompanyCard key={company.id ?? company.name} company={company} />)}</div>}
            {showCompanyForm && <CompanyDialog onClose={() => setShowCompanyForm(false)} onSuccess={() => {
                setShowCompanyForm(false)
                loadCompanies()
            }} />}
            <Toaster />
        </div>
    )
}
