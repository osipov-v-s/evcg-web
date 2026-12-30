import { FormEvent, useCallback, useEffect, useState } from "react"
import toast from "react-hot-toast"
import { Icon } from "../ui/icon/Icon"
import { profession, Specialist, SpecialistsFilter } from "../../types/specialist.types"
import { specialistsAPI } from "../../api/specialistApi"
import { getApiErrorMessage } from "../../api/error"
import { useAuth } from "../../hooks/useAuth"
import "./SpecialistsPage.css"
import "./styles/cards.css"
import { SpecialistCard } from "./specialists/SpecialistCard"
import { Pagination } from "../ui/pagination/Pagination"
import { PageHeader } from "../ui/page-header/PageHeader"
import { FilterBar } from "../ui/filter-bar/FilterBar"
import { StatusMessage } from "../ui/status-message/StatusMessage"
import { SpecialistImportForm } from "./specialists/SpecialistImportForm"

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
    </div>
}
