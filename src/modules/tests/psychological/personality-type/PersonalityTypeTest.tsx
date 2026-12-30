import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion"
import api, { getBaseUrl } from "../../../../shared/api/api"
import { createStandardTest } from "../../engine/createStandardTest"

export const PersonalityTypeTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    layout: "pair",
    // У каждой профессии есть код type. По этому коду страница результата группирует выбранные профессии.
    fetchData: async () => {
        const response = await api.get(`${getBaseUrl()}/public/prof_holland/data/profHollandFormA.json`)
        return response.data.data as Task[]
    },
    resultPath: "/tests/prof-holland/results",
    stateKey: "hollandTasks",
})
