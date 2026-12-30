import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion";
import { createStandardTest } from "../../engine/createStandardTest";
import api, { getBaseUrl } from "../../../../shared/api/api";

export const ProfessionalPreferencesTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    layout: "triple",
    fetchData: async () => {
        const tasksData = (await api.get(`${getBaseUrl()}/public/professional_preferences/data/professionalPreferences.json`)).data.data as Task[]
        return tasksData.map((task) => ({
            ...task,
            taskNumber: task.id,
            userAnswer: 0,
        }))
    },
    resultPath: "/tests/professional-preferences/results",
    // Исторически ключ записан в единственном числе. Страница результата ждёт под ним весь массив вопросов.
    stateKey: "professionalPreferencesTask",
    hideSkipButton: true,
})
