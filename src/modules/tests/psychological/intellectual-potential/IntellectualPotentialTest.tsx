import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion"
import axios from "axios"
import { getBaseUrl } from "../../../../shared/api/api"
import { intellectualPotentialForms } from "../../config/testForms"
import { createFormSelectionTest } from "../../engine/createFormSelectionTest"

const IQ_FORMS = intellectualPotentialForms.map(form => ({ ...form, data: [] }))

const generateOptions = (count: number) => Array.from({ length: count }, (_, num) => ({
    id: num + 1,
    text: (num + 1).toString(),
    isPicked: false,
}))

export const IntellectualPotentialTest = createFormSelectionTest<Task>({
    forms: IQ_FORMS,
    Component: SingleChoiceQuestion,
    fetchFormData: async (formId) => {
        const response = await axios.get(`${getBaseUrl()}/public/iq_potential/data/${formId}.json`)

        return response.data[formId].questions.map((task: Task) => ({
            ...task,
            options: generateOptions(6)
        }))
    },
    resultPath: "/tests/iq-potential/results",
    stateKey: "tasks",
    stateKeyForm: "iqTestForm",
    description: "Решай быстро, пропуская сложные задачи и возвращайся к ним позже. Выбери 1 из 6 фигур которая подходит в свободный квадрат.",
    hasTimer: true,
    initialSeconds: 720,
    autoNavigationOnTimeout: true,
    pickerStyle: "squeezed",
    optionStyle: "row",
})

{/* 
export const IqPotentialTest = createFormSelectionTest({
    forms: IQ_FORMS,
    fetchFormData: async (formId) => {
        const response = await axios.get(`${getBaseUrl()}/public/iq_potential/data/${formId}.json`)
        console.log(response.data)
        return response.data[formId].questions.map((task: Task) => ({
            ...task,
            options: generateOptions(6)
        }))
    },
    resultPath: "/tests/iq-potential-results",
    stateKey: "tasks",
    Component: SingleOptionsPicker,
    componentProps: { pickerStyleType: "squeezed", optionStyleType: "row" },
    initialSeconds: 720,
    autoNavigateOnTimeout: true
})
*/}
