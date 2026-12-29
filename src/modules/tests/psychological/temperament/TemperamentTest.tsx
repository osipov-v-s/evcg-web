import { temperamentForms } from "../../config/testForms"
import { YesNoQuestion } from "../../components/YesNoQuestion/YesNoQuestion"
import { TemperamentFormA, TemperamentFormB, TemperamentOption } from "./data/questions"
import { createFormSelectionTest } from "../../engine/createFormSelectionTest"

// В исходной форме answer хранит ключ для подсчёта. В копии для прохождения это поле заполняет сам ученик.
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
})
