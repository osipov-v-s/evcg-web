import { tasks as tasksData } from "../../../../assets/data/tests/engineering-thinking/questions.json"
import { SingleChoiceQuestion, Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import { createStandardTest } from "../../engine/createStandardTest"

export const EngineeringThinkingTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    layout: "mechanics",
    // Схему связываем с заданием по id. Порядок вопросов в массиве на имя файла не влияет.
    fetchData: async () => tasksData.map(task => ({
        ...task,
        imageUrl: new URL(`../../../../assets/images/tests/engineering-thinking/image${task.id}.jpg`, import.meta.url).href,
    })),
    resultPath: "/tests/engineering-thinking/results",
    stateKey: "tasks",
    initialSeconds: 1500,
    autoNavigationOnTimeout: true,
})
