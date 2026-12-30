import { useEffect, useState } from "react"
import { StoredFileFilters } from "../../types/file.types"
import { useStoredFiles } from "../../hooks/useStoredFiles"
import toast from "react-hot-toast"
import { getApiErrorMessage } from "../../api/error"
import { PageHeader } from "../ui/page-header/PageHeader"
import { StatusMessage } from "../ui/status-message/StatusMessage"
import { FileCard } from "./files/FileCard"
import { Pagination } from "../ui/pagination/Pagination"
import { FilesFilterBar } from "./files/FilesFilterBar"

const PAGE_SIZE = 20
const emptyFilters: StoredFileFilters = {}

export const FilesPage = () => {
    const [filters, setFilters] = useState<StoredFileFilters>(emptyFilters)
    const [page, setPage] = useState(0)

    const {response, isLoading, error} = useStoredFiles({
        filters,
        page,
        size: PAGE_SIZE
    })
    useEffect(() => {
        if (error) toast.error(getApiErrorMessage(error, "Не удалось загрузить файлы"), { position: "top-right" })
    }, [error])
    const applyFilter = (nextFilters: StoredFileFilters) => {
        setPage(0)
        setFilters(nextFilters)
    }
    // Флаг первой загрузки
    const isInitialLoading = isLoading && !response
    const isEmpty = !isLoading && response?.content.length === 0

    return(
        <div className="admin-list-wrapper admin-entity-page">
            <PageHeader
                description="Все доступные файлы: симуляции, сессии сравнения и публичные ресурсы"/>
            <FilesFilterBar filters={filters} onApply={applyFilter} />
            {isInitialLoading ? (<StatusMessage variant="loading" message="Загружаем файлы..." />) 
                : isEmpty && (<StatusMessage variant="empty" title="Файлы не найдены" message="Измените параметры фильтрации"/>) }
            {!isInitialLoading && !isEmpty && (
                <div className="cards-container">
                    {response?.content.map(file => (
                        <FileCard key={file.id} file={file} />
                    ))}
                </div>
            )}
            {response && (
                <Pagination
                    currentPage={page}
                    setCurrentPage={setPage}
                    total={response.totalPages}
                />
            )}
        </div>
    )
}
