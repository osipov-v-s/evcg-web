import { groupQuestions, type GroupRolesQuestion } from "./data/questions"
import { ConstantSumSlider } from "../../components/ConstantSumSlider/ConstantSumSlider"
import { createStandardTest } from "../../engine/createStandardTest"

// Один элемент tasks — целая группа. Сохраняем вложенность, чтобы при возврате восстановить все восемь значений.
export const GroupRolesTest = createStandardTest<GroupRolesQuestion[]>({
    Component: ConstantSumSlider,
    fetchData: async () => groupQuestions,
    resultPath: "/tests/group-roles/results",
    stateKey: "groupQuestionsResult",
})
