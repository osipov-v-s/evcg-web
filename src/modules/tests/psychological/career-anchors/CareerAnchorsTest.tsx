import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion";
import { createStandardTest } from "../../engine/createStandardTest";
import api, { getBaseUrl } from "../../../../shared/api/api";

// В этой шкале id совпадает с оценкой от 1 до 10. Из этих значений считается среднее по направлению.
const generateOptions = (count: number) => Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    text: String(index + 1),
    isPicked: false,
}))

export const CareerAnchorsTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    layout: "range",
    fetchData: async () => {
        const tasksData = (await api.get(`${getBaseUrl()}/public/career_anchors/data/careerAnchors.json`)).data.data as Task[]

        return tasksData.map((task: Task) => ({
            ...task,
            taskNumber: task.id,
            options: generateOptions(10),
            userAnswer: 0,
        }))
    },
    resultPath: "/tests/career-anchors/results",
    stateKey: "careerAnchorsTasks",
    hideSkipButton: true,
})
