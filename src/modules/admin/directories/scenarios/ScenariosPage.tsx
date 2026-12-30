import toast from "react-hot-toast"
import { DirectoryEditor } from "../DirectoryEditor"
import api from "../../../../shared/api/api"
import { useAuth } from "../../../../app/providers/AuthProvider"

export const ScenariosPage = () => {
    const {getToken} = useAuth()
    //if empty calculate for all
    const recalculateScenarioSuccessRate = async (scenarioId: number) => {
        try {
            const params = new URLSearchParams({scenarioId: scenarioId.toString()})
            const token = getToken()
            const res = await api.post(`/api/simulations/success-rate?${params.toString()}`, null, {headers: {Authorization: token}})
            toast.success(`id=${scenarioId}, ${JSON.stringify(res.data)}`, {duration: 7500})
        } catch(err) {
            toast.error(`${err}`)
        }
    }
    return (<>
        <DirectoryEditor
            getApiUrl="/api/simulations/scenarios" //GET
            patchApiUrl="/api/simulations/scenarios" //PATCH update
            postApiUrl="/api/simulations/scenarios" //POST create
            apiParams={["name", "p1", "p2", "p3", "p4", "expectingTimeSec", "maxAttempts"]}
            //can call this for name in table header
            paramsAddons={{"id": {"fn": recalculateScenarioSuccessRate, "msg": "Расчет"}}}  
        />
    </>)
}
