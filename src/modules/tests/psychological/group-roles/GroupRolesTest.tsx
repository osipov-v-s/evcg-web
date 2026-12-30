import { groupQuestions, type GroupRolesQuestion } from "../../../../assets/data/tests/group-roles/questions"
import { ConstantSumSlider } from "../../questions/constant-sum-slider/ConstantSumSlider"
import { createStandardTest } from "../../engine/createStandardTest"

// Один элемент tasks — целая группа. Сохраняем вложенность, чтобы при возврате восстановить все восемь значений.
export const GroupRolesTest = createStandardTest<GroupRolesQuestion[]>({
    Component: ConstantSumSlider,
    fetchData: async () => groupQuestions,
    resultPath: "/tests/group-roles/results",
    stateKey: "groupQuestionsResult",
})
