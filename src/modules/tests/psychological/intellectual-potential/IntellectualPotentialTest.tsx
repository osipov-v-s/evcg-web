import { SingleChoiceQuestion, Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import axios from "axios"
import { getBaseUrl } from "../../../../api/api"
import { intellectualPotentialForms } from "../../../../config/tests/testForms"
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
    layout: "logic",
    fetchFormData: async (formId) => {
        // Идентификатор формы одновременно задаёт имя файла и поле с вопросами внутри него.
        const response = await axios.get(`${getBaseUrl()}/public/iq_potential/data/${formId}.json`)

        return response.data[formId].questions.map((task: Task) => ({
            ...task,
            // Номера заданий повторяются в обеих формах. Берём рисунок из папки выбранной формы.
            imageUrl: formId === "iqTestFormB"
                ? new URL(`../../../../assets/images/tests/intellectual-potential/form2/${task.id}.png`, import.meta.url).href
                : new URL(`../../../../assets/images/tests/intellectual-potential/form1/${task.id}.png`, import.meta.url).href,
            options: generateOptions(6)
        }))
    },
    resultPath: "/tests/iq-potential/results",
    stateKey: "tasks",
    stateKeyForm: "iqTestForm",
    initialSeconds: 720,
    autoNavigationOnTimeout: true,
})
