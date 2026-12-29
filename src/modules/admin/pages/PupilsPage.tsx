import { FormEvent, useCallback, useEffect, useState } from "react"
import toast, {Toaster} from "react-hot-toast"
import { Icon } from "../../../shared/ui/Icon/Icon"
import { PupilFilters, PupilListResponse } from "../../pupils/types/pupil.types"
import { Gender } from "../../../shared/types/gender.types"
import { pupilApi } from "../../pupils/api/pupilApi"
import { educationApi } from "../../pupils/api/educationApi"
import { getApiErrorMessage } from "../../../shared/api/error"
import { School } from "../../pupils/types/education.types"
import "../styles/cards.css"
import { Pagination } from "../../../shared/ui/Pagination/Pagination"
import { PupilCard } from "../../pupils/components/PupilCard/PupilCard"
import { useAuth } from "../../../app/providers/AuthProvider"
import { PageHeader } from "../../../shared/ui/PageHeader/PageHeader"
import { FilterBar } from "../../../shared/ui/FilterBar/FilterBar"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { PupilImportForm } from "../components/PupilImportForm/PupilImportForm"

const emptyFilters: PupilFilters = {}

export const PupilsPage = () => {
    const {getToken} = useAuth()
    const [response, setResponse] = useState<PupilListResponse>()
    const [schools, setSchools] = useState<School[]>([])
    const [draftFilters, setDraftFilters] = useState<PupilFilters>(emptyFilters)
    const [filters, setFilters] = useState<PupilFilters>(emptyFilters)
    const [currentPage, setCurrentPage] = useState(0)
    const [isLoading, setIsLoading] = useState(true)
    const size = 9

    const fetchPupils = useCallback(async (signal: AbortSignal) => {
        try {
            setIsLoading(true)
            setResponse(await pupilApi.getAllPupils(currentPage, size, getToken(), filters, signal))
        } catch (error) {
            if (error instanceof DOMException && error.name === "AbortError") return
            toast.error(getApiErrorMessage(error, "Не удалось загрузить список учеников"))
        } finally {
            setIsLoading(false)
        }
    }, [currentPage, filters, getToken])

    useEffect(() => {
        educationApi.getSchools(getToken()).then(setSchools).catch(() => setSchools([]))
    }, [getToken])

    useEffect(() => {
        const controller = new AbortController()
        fetchPupils(controller.signal)
        return () => controller.abort()
    }, [fetchPupils])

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
        <PageHeader description="Профили школьников, образовательные организации и классы." />

        <details className="admin-action-panel">
            <summary><Icon name="upload" /> Массовая загрузка XLSX</summary>
            <PupilImportForm />
        </details>

        <form onSubmit={applyFilters}>
            <FilterBar onReset={resetFilters}>
                <input aria-label="ФИО" placeholder="ФИО" value={draftFilters.name || ""} onChange={e => setDraftFilters({...draftFilters, name: e.target.value})} />
                <input aria-label="Email" type="text" placeholder="Логин" value={draftFilters.email || ""} onChange={e => setDraftFilters({...draftFilters, email: e.target.value})} />
                <select aria-label="Школа" value={draftFilters.school || ""} onChange={e => setDraftFilters({...draftFilters, school: e.target.value})}>
                    <option value="">Все школы</option>
                    {schools.map(school => <option key={school.id} value={school.name}>{school.name}</option>)}
                </select>
                <select aria-label="Класс" value={draftFilters.classNumber || ""} onChange={e => setDraftFilters({...draftFilters, classNumber: e.target.value ? Number(e.target.value) : undefined})}>
                    <option value="">Все классы</option>
                    {[5,6,7,8,9,10,11].map(value => <option key={value} value={value}>{value} класс</option>)}
                </select>
                <select aria-label="Пол" value={draftFilters.gender || ""} onChange={e => setDraftFilters({...draftFilters, gender: e.target.value as Gender || undefined})}>
                    <option value="">Любой пол</option><option value={Gender.MALE}>Мужской</option><option value={Gender.FEMALE}>Женский</option>
                </select>
                <button className="primary-action" type="submit">Применить</button>
            </FilterBar>
        </form>

        {isLoading && !response ? <StatusMessage variant="loading" message="Загружаем учеников…" />
            : response?.content.length === 0 ? <StatusMessage variant="empty" title="Ученики не найдены" message="Измените фильтры или загрузите данные." />
            : <div className="cards-container">{response?.content.map(pupil => <PupilCard key={pupil.pupilDTO.id ?? pupil.email} pupil={pupil} />)}</div>}

        {response && <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} total={response.totalPages} />}
        <Toaster position="top-right" />
    </div>
}
