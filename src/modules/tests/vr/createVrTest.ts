import { SingleChoiceQuestion, Task } from "../components/SingleChoiceQuestion/SingleChoiceQuestion"
import { MultipleChoiceQuestion, MultipleTask } from "../components/MultipleChoiceQuestion/MultipleChoiceQuestion"
import { createChainedTest, testStep } from "../engine/createChainedTest"

export type RawOption = {
    id: number
    text: string
    correct?: boolean
    type?: string
}

export type RawTask = {
    id: number
    text: string
    direction?: number
    options: RawOption[]
    userAnswer?: number
}

export interface VrTestOptions {
    fetchSingleChoice: () => Promise<RawTask[]>
    fetchMultipleChoice: () => Promise<RawTask[]>
    resultPath: string
    profession: string
    stage: "До VR" | "После VR"
    firstStepDescription?: string
    secondStepDescription?: string
    checkRequired?: number
}

// Собираем обе части одного этапа. Ключи testFirstStep и testSecondStep читает расчёт результата VR.
export const createVrTest = ({
    fetchSingleChoice,
    fetchMultipleChoice,
    resultPath,
    profession,
    stage,
    firstStepDescription,
    secondStepDescription,
    checkRequired = 2
}: VrTestOptions) => {

    const loadSingleChoiceTasks = async (): Promise<Task[]> => {
        const data = await fetchSingleChoice()
        return (data || []).map((task) => ({
            ...task,
            taskNumber: task.id,
            options: (task.options || []).map((option) => ({
                ...option,
                isPicked: false,
            })),
            userAnswer: 0,
        }))
    }

    // При подготовке флажков сохраняем correct из исходных вариантов. Он нужен только при расчёте знаний.
    const loadMultipleChoiceTasks = async (): Promise<MultipleTask[]> => {
        const data = await fetchMultipleChoice()
        return (data || []).map((task) => ({
            ...task,
            taskNumber: task.id,
            userAnswers: [],
            options: (task.options || []).map((option) => ({
                ...option,
                isChecked: false,
            })),
        }))
    }

    return createChainedTest({
        resultPath,
        steps: [
            testStep<Task>({
                id: "testFirstStep",
                Component: SingleChoiceQuestion,
                fetchData: loadSingleChoiceTasks,
                description: firstStepDescription,
                layout: "rating",
                profession,
                edition: stage + " · Часть 1",
                hideSkipButton: true,
            }),
            testStep<MultipleTask>({
                id: "testSecondStep",
                Component: MultipleChoiceQuestion,
                fetchData: loadMultipleChoiceTasks,
                description: secondStepDescription,
                profession,
                edition: stage + " · Часть 2",
                checkRequired,
            }),
        ],
    })
}
