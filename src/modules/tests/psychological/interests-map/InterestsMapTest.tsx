import { SingleChoiceQuestion, Task } from "../../questions/single-choice-question/SingleChoiceQuestion";
import { createStandardTest } from "../../engine/createStandardTest";
import api, { getBaseUrl } from "../../../../api/api";

export const InterestsMapTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    layout: "rating",
    // Поле direction связывает задание с направлением интересов. Порядок заданий не влияет на группировку.
    fetchData: async () => {
        const tasksData = (await api.get(`${getBaseUrl()}/public/interests_map/data/interestsMap.json`)).data.data as Task[]
        return tasksData.map((task) => ({
            ...task,
            taskNumber: task.id,
            userAnswer: 0,
        }))
    },
    resultPath: "/tests/interests-map/results",
    stateKey: "interestsMapTasks",
    hideSkipButton: true,
})
