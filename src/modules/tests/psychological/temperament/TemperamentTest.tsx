import { temperamentForms } from "../../config/testForms"
import { YesNoQuestion } from "../../components/YesNoQuestion/YesNoQuestion"
import { TemperamentFormA, TemperamentFormB, TemperamentOption } from "./data/questions"
import { createFormSelectionTest } from "../../engine/createFormSelectionTest"

const resetAnswers = (data: TemperamentOption[]) => {
    return data.map(({answer, ...rest}) => rest)
}

const TEMPERAMENT_FORMS = temperamentForms.map(form => ({
    ...form,
    data: resetAnswers(form.id === "A" ? TemperamentFormA : TemperamentFormB),
}))

export const TemperamentTest = createFormSelectionTest<TemperamentOption>({
    forms: TEMPERAMENT_FORMS,
    Component: YesNoQuestion,
    resultPath: "/tests/temperament/results",
    stateKey: "options",
    stateKeyForm: "temperamentForm",
    description: 'Честно отвечай "Да" или "Нет", не думая долго над вопросами.',
    hasTimer: true,
    initialSeconds: 0,
})

{/*
export const TemperamentTest = createFormSelectionTest({
    forms: TEMPERAMENT_FORMS,
    resultPath: "/tests/temperament-results",
    stateKey: "options",
    stateKeyForm: "temperamentForm",
    Component: PositiveNegative,
    hasTimer: true,
    initialSeconds: 0
})
*/}
