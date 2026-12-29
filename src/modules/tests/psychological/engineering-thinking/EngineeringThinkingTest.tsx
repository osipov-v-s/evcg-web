import { tasks as tasksData } from "./data/questions.json"
import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion"
import { createStandardTest } from "../../engine/createStandardTest"

export const EngineeringThinkingTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    fetchData: async () => tasksData as Task[],
    resultPath: "/tests/engineering-thinking/results",
    stateKey: "tasks",
    description: "Представляй механизмы в движении и опирайся на законы физики. Выбери 1 из 3 вариантов который кажется тебе верным.",
    initialSeconds: 1500,
    autoStartTimer: true,
    autoNavigationOnTimeout: true,
    pickerStyle: "extended",
    optionStyle: "column",
})

{/* 
export const EngineeringThinkingTest = createStandartTest({
    fetchData: async () => tasksData as Task[],
    resultPath: "/tests/engineering-thinking-results",
    stateKey: "tasks",
    initialSeconds: 1500,
    autoStartTimer: true,
    autoNavigateOnTimeout: true,
    pickerStyle: "extended",
    optionStyle: "column"
})
*/}