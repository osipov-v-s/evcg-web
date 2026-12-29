import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion"
import api, { getBaseUrl } from "../../../../shared/api/api"
import { createStandardTest } from "../../engine/createStandardTest"

export const PersonalityTypeTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    fetchData: async () => {
        const response = await api.get(`${getBaseUrl()}/public/prof_holland/data/profHollandFormA.json`)
        return response.data.data as Task[]
    },
    resultPath: "/tests/prof-holland/results",
    stateKey: "hollandTasks",
    description: "Выбирай занятия, которые приносят тебе удовольствие, и будь предельно искренним.",
    autoStartTimer: true,
    pickerStyle: "squeezed",
    optionStyle: "column",
})

{/* 
export const PersonalityTypeTest = createStandartTest({
    fetchData: async () => {
        const response = await api.get(`${getBaseUrl()}/public/prof_holland/data/profHollandFormA.json`)
        return response.data.data as Task[]
    },
    resultPath: "/tests/prof-holland-results",
    stateKey: "hollandTasks",
    autoStartTimer: true
})
*/}
