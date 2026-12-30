import { TestResultResponse } from "../../../types/test.types"
import { ProfessionalOrientationTask, professionalOrientationTypeParam } from "../../../types/tests/professional-orientation/types"

export const calculateResults = (testData: ProfessionalOrientationTask[]): TestResultResponse => {
    const result: TestResultResponse = {
        completionTimeSeconds: 0,
        testTypeName: "Professional-Orientation-Klimov",
        psychParams: [
            { name: "human_score", param: 0 },
            { name: "nature_score", param: 0 },
            { name: "tech_score", param: 0 },
            { name: "sign_score", param: 0 },
            { name: "artistic_score", param: 0 }
        ]
    }

    testData.forEach(task => {
        const pickedOption = task.options.find(op => op.isPicked === true)
        if (!pickedOption) return
        // Короткий код занятия переводим в имя одного из пяти показателей результата.
        result.psychParams.forEach(option => {
            if (option.name === professionalOrientationTypeParam[pickedOption?.type])
                option.param += 1
        })
    })
    return result
}
