import { FormEvent, useCallback, useEffect, useState } from "react"
import toast, {Toaster} from "react-hot-toast"
import { Icon } from "../../../shared/ui/Icon/Icon"
import { profession, Specialist, SpecialistsFilter } from "../../../shared/types/specialist.types"
import { specialistsAPI } from "../../../shared/api/specialistApi"
import { getApiErrorMessage } from "../../../shared/api/error"
import { useAuth } from "../../../app/providers/AuthProvider"
import "./SpecialistsPage.css"
import "../styles/cards.css"
import { SpecialistCard } from "../components/specialists/SpecialistCard"
import { Pagination } from "../../../shared/ui/Pagination/Pagination"
import { PageHeader } from "../../../shared/ui/PageHeader/PageHeader"
import { FilterBar } from "../../../shared/ui/FilterBar/FilterBar"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { SpecialistImportForm } from "../components/specialists/SpecialistImportForm"

const emptyFilters: SpecialistsFilter = {}

export const SpecialistsPage = () => {
    const {getToken} = useAuth()
    const [specialists, setSpecialists] = useState<Specialist[]>([])
    const [professions, setProfessions] = useState<profession[]>([])
    const [draftFilters, setDraftFilters] = useState<SpecialistsFilter>(emptyFilters)
    const [filters, setFilters] = useState<SpecialistsFilter>(emptyFilters)
    const [currentPage, setCurrentPage] = useState(0)
    const [totalPages, setTotalPages] = useState(0)
    const [isLoading, setIsLoading] = useState(true)
    const size = 9

    const loadSpecialists = useCallback(async (signal: AbortSignal) => {
        try {
            setIsLoading(true)
            const page = await specialistsAPI.getSpecialistsPage(currentPage, size, getToken(), filters, signal)
            setSpecialists(page.content)
            setTotalPages(page.totalPages)
        } catch (error) {
            toast.error(getApiErrorMessage(error, "Не удалось загрузить специалистов"))
        } finally {
            setIsLoading(false)
        }
    }, [currentPage, filters, getToken])

    useEffect(() => {
        specialistsAPI.getProfessions().then(setProfessions).catch(() => setProfessions([]))
    }, [])

    useEffect(() => {
        const controller = new AbortController()
        loadSpecialists(controller.signal)
        return () => controller.abort()
    }, [loadSpecialists])

    const applyFilters = (event: FormEvent) => {
        event.preventDefault()
        setCurrentPage(0)
        setFilters(draftFilters)
    }

    const resetFilters = () => {
        setDraftFilters(emptyFilters)
        setFilters(emptyFilters)
        setCurrentPage(0)
    }

    return <div className="admin-list-wrapper admin-entity-page">
        <PageHeader description="Представители профессий, формирующие данные для референсных моделей." />

        <details className="admin-action-panel">
            <summary><Icon name="upload" /> Массовая загрузка XLSX</summary>
            <SpecialistImportForm />
        </details>

        <form onSubmit={applyFilters}>
            <FilterBar onReset={resetFilters}>
                <input aria-label="ФИО" placeholder="ФИО" value={draftFilters.name || ""} onChange={e => setDraftFilters({...draftFilters, name: e.target.value})} />
                <select aria-label="Профессия" value={draftFilters.profession || ""} onChange={e => setDraftFilters({...draftFilters, profession: e.target.value})}>
                    <option value="">Все профессии</option>
                    {professions.map(item => <option key={item.id} value={item.name}>{item.name}</option>)}
                </select>
                <input aria-label="Место работы" placeholder="Место работы" value={draftFilters.company || ""} onChange={e => setDraftFilters({...draftFilters, company: e.target.value})} />
                <button className="primary-action" type="submit">Применить</button>
            </FilterBar>
        </form>

        {isLoading && specialists.length === 0 ? <StatusMessage variant="loading" message="Загружаем специалистов…" />
            : specialists.length === 0 ? <StatusMessage variant="empty" title="Специалисты не найдены" message="Измените фильтры или загрузите данные." />
            : <div className="cards-container">{specialists.map(specialist => <SpecialistCard key={specialist.id ?? specialist.email} specialist={specialist} />)}</div>}

        <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} total={totalPages} />
        <Toaster />
    </div>
}
