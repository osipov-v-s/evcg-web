import { SimulationResponse } from "../../types/simulation.types"
import { SimulationCard } from "./SimulationCard"
import "../../pages/SimulationsPage.css"
interface SimulationsListProps {
    simulations: SimulationResponse[]
    deleteSimulation: (id: number) => void
}
export const SimulationsList = ({simulations, deleteSimulation} : SimulationsListProps) => {
    if (simulations.length === 0) return (
        <p>Симуляций не нашлось</p>
    )
    return (<>
        <div className="simulations-list">
            {simulations.map(simulation => (
                <SimulationCard deleteSimulation={deleteSimulation} simulation={simulation} />
            ))}
        </div>
    </>)
}
