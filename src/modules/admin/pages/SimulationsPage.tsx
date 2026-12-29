import { useCallback, useEffect, useState } from "react"
import { SimulationsList } from "../components/simulations/SimulationsList"
import { simulationAPI } from "../api/simulationApi"
import { useAuth } from "../../../app/providers/AuthProvider"
import { PaginatedSimulationResponse, SimulationRequest, SimulationResponse } from "../types/simulation.types"
import { SimulationFilterBar } from "../components/simulations/SimulationFilterBar"
import toast, { Toaster } from "react-hot-toast"
import { Pagination } from "../../../shared/ui/Pagination/Pagination"
import { PageHeader } from "../../../shared/ui/PageHeader/PageHeader"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { getApiErrorMessage } from "../../../shared/api/error"
import api from "../../../shared/api/api"

//TODO добавить фильтрацию, сделать страницы
export const SimulationsPage = () => {
    const { getToken } = useAuth()
    const [simulations, setSimulations] = useState<SimulationResponse[]>([])
    const [simulationRequest, setSimulationsRequest] = useState<SimulationRequest>({
        email: undefined,
        startSimulation: undefined,
        endSimulation: undefined,
        profession: undefined,
        simulationType: undefined,
        scenario: undefined,
        simulationDataSource: undefined
    })
    const [currentPage, setCurrentPage] = useState<number>(0)
    const [size, setSize] = useState<number>(10)
    const [totalPages, setTotalPages] = useState<number>(0)
    const [isLoading, setIsLoading] = useState(true)
    const loadSimulations = useCallback(async (signal: AbortSignal) => {
        try {
            setIsLoading(true)
            const token = getToken()
            //TODO can use metadata from page
            const page = await simulationAPI.getSimulationsPageable(simulationRequest, currentPage, size, token, signal)
            setSimulations(page.content)
            setTotalPages(page.totalPages)
        } catch (err) {
            console.error(err)
            toast.error(getApiErrorMessage(err, "Не удалось загрузить симуляции. Проверьте даты."))
        } finally {
            setIsLoading(false)
        }
    }, [simulationRequest, currentPage, size])
    const deleteSimulation = async (id: number) => {
        try {
            await api.delete(`/api/simulations/${id}`)
            setSimulations(prev => prev.filter(sim => sim.simulation.id != id))
            toast.success("Симуляция успешно удалена")
        } catch(err) {
            toast.error(`Ошибка при удалении симуляции ${err}`)
        }
    }
    useEffect(() => {
        //if (!simulationRequest) return
        const controller = new AbortController()
        loadSimulations(controller.signal)
        return () => {
            controller.abort()
        }
    }, [simulationRequest, currentPage, size])

    return (<>
        <div className="simulations-page">

            <PageHeader description="Файлы и метаданные, поступившие из VR-приложений и внешних систем." />

            <SimulationFilterBar
                simulationsRequest={simulationRequest}
                onApply={request => { setCurrentPage(0); setSimulationsRequest(request) }} />
            {isLoading && simulations.length === 0
                ? <StatusMessage variant="loading" message="Загружаем симуляции…" />
                : simulations.length === 0
                    ? <StatusMessage variant="empty" title="Симуляции не найдены" message="Измените фильтры или период." />
                    : <SimulationsList simulations={simulations} deleteSimulation={deleteSimulation} />}


            <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} total={totalPages} />
            <Toaster />
        </div>
    </>)
}
