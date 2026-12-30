import { tasks as tasksData } from "../../../../assets/data/tests/professional-orientation/questions.json"
import { SingleChoiceQuestion, Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import { createStandardTest } from "../../engine/createStandardTest"

export const ProfessionalOrientationTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    layout: "orientation",
    // У вариантов есть поле type для расчёта по Климову. Его нужно сохранить вместе с выбранным вариантом.
    fetchData: async () => tasksData as Task[],
    resultPath: "/tests/professional-orientation-klimov/results",
    stateKey: "klimovTasks",
})
