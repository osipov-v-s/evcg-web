import toast from "react-hot-toast"
import { ApiTemplate } from "../ApiTemplate"
import api from "../../../../services/api/api"
//if empty calculate for all
const recalculateScenarioSuccessRate = async (name: string) => {
    try {
        const params = new URLSearchParams({name: name})
        console.log(params.toString())
        //await api.post(`/api/simulations/success-rate${params.toString()}`)
        toast.success(`${name} recalculated!`)
    } catch(err) {
        toast.error(`${err}`)
    }
}
export const ScenariosForm = () => {
    return (<>
        <ApiTemplate
            getApiUrl="/api/simulations/scenarios" //GET
            patchApiUrl="/api/simulations/scenarios" //PATCH update
            postApiUrl="/api/simulations/scenarios" //POST create
            apiParams={["name", "p1", "p2", "p3", "p4", "expectingTimeSec", "maxAttempts"]}
            //can call this for name in table header
            paramsAddons={{"name": recalculateScenarioSuccessRate}}  
            name="Сценарии симуляций"/>
    </>)
}
