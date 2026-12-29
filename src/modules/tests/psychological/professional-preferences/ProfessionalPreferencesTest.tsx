import { SingleChoiceQuestion, Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion";
import { createStandardTest } from "../../engine/createStandardTest";
import api, { getBaseUrl } from "../../../../shared/api/api";

export const ProfessionalPreferencesTest = createStandardTest<Task>({
    Component: SingleChoiceQuestion,
    fetchData: async () => {
        const tasksData = (await api.get(`${getBaseUrl()}/public/professional_preferences/data/professionalPreferences.json`)).data.data as Task[]
        return tasksData.map((task) => ({
            ...task,
            taskNumber: task.id,
            options: task.options.map((option) => ({
                ...option,
            })),
            userAnswer: 0,
        })) as Task[]},
    resultPath: "/tests/professional-preferences/results",
    stateKey: "professionalPreferencesTask",
    description: "Выбери то, что нравится или ближе именно тебе.",
    autoStartTimer: true,
    pickerStyle: "squeezed",
    optionStyle: "column",
    hideSkipButton: true,
})