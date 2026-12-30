import path from "path"
import api from "../../../../shared/api/api"
import { BASE_URL } from "../../../../shared/api/baseUrl"
import { SimulationResponse } from "../../types/simulation.types"
import "../../pages/SimulationsPage.css"
import { TextInput } from "../../../../shared/ui/TextInput/TextInput"
import { useEffect, useRef, useState } from "react"
import { simulationAPI } from "../../api/simulationApi"
import toast, { Toaster } from "react-hot-toast"
import { useAuth } from "../../../../app/providers/AuthProvider"
import { StoredFile } from "../../types/file.types"
import { storedFileApi } from "../../api/storedFileApi"
import { Icon } from "../../../../shared/ui/Icon/Icon"

interface SimulationCardProps {
    simulation: SimulationResponse
    deleteSimulation: (id: number) => void
    
}
export const SimulationCard = ({simulation, deleteSimulation}: SimulationCardProps) => {
    const [description, setDescription] = useState<string>(simulation.simulation.description)
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)
    const {getToken} = useAuth()
    const handleDescription = (e: any) => {
        const value = e.target.value
        setDescription(value)
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        
        // Set new timeout (same pattern as filter bar)
        timeoutRef.current = setTimeout(async () => {
            try {
                await simulationAPI.updateSimulationDescription(simulation.simulation.id, value)
                toast.success("Описание обновлено")
            } catch(err) {
                console.error(err)
                toast.error(`Ошибка при обновлении описания для ${err}`)
            }
        }, 1500)
        
    }

    const downloadFile = async(file: StoredFile, token: string) => {
        try {
            storedFileApi.downloadFile(file, token)
        } catch(e) {
            toast.error(`Возникла ошибка при загрузке файла, ${e}`)
        }
    }
    useEffect(() => {
        return () => {
            if (timeoutRef.current)
                clearTimeout(timeoutRef.current)
        }
    }, [])
    return( 
        <div className="base-card">
            <div className="card-title">
                <span>{simulation.simulation.email}</span>
                <button type="button" aria-label="Удалить симуляцию" onClick={() => deleteSimulation(simulation.simulation.id)}>
                    <Icon name="trash" color="red" />
                </button>
            </div>
            <div className="flex gap-4 flex-wrap">
                <div className="info-row">
                    <span className="info-label"> <b>Профессия:</b></span>
                    <span>{simulation.simulation.profession || '--'}</span>
                </div>
                <div className="info-row">
                    <span className="info-label"> <b>Тип:</b></span>
                    <span>{simulation.simulation.simulationType || '--'}</span>
                </div>
                <div className="info-row">
                    <span className="info-label"> <b>Сценарий:</b> </span>
                    <span>{simulation.simulation.scenario || '--'}</span>
                </div>
                <div className="info-row">
                    <span className="info-label"><b>Источник данных:</b></span>
                    <span>{simulation.simulation.simulationDataSource || '--'}</span>
                </div>
                <div className="info-row">
                    <span className="info-label"> <b>IUS индекс:</b>  </span>
                    <span>{simulation.simulation.successRate} ({Math.round(simulation.simulation.successRate * 100)}%)</span>
                </div>
                
                <div className="info-row">
                    <span className="info-label"> <b>Файл:</b> </span>
                    <a download onClick={() => downloadFile(simulation.simulation.file, getToken())}>
                        {simulation.simulation.file.originalName}
                    </a>
                    <p>{simulation.simulation.file.sizeBytes}Б</p>
                </div>
            </div>
            <textarea 
                className="description p-2 mt-2" 
                name="description" 
                placeholder="Описание..."
                value={description}
                onChange={handleDescription}/>
            
            <div className="card-footer">
                <span>{simulation.simulation.startSimulation || '--'}</span>
                <span>{simulation.simulation.endSimulation || '--'}</span>
            </div>
        </div>)

}
