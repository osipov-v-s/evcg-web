import { tasks as tasksData } from "./data/questions.json"
import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion"
import { createStandardTest } from "../../engine/createStandardTest"

export const ProfessionalOrientationTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    fetchData: async () => tasksData as Task[],
    resultPath: "/tests/professional-orientation-klimov/results",
    stateKey: "klimovTasks",
    description: "Выбери то, что нравится или ближе именно тебе.",
    autoStartTimer: true,
    pickerStyle: "squeezed",
    optionStyle: "column",
})

{/*
export const ProfessionalOrientationTest = createStandartTest({
    fetchData: async () => tasksData as Task[],
    resultPath: "/tests/professional-orientation-klimov-results",
    stateKey: "klimovTasks",
    autoStartTimer: true
})
*/}
