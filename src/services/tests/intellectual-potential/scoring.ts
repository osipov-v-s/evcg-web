import { PupilResponse } from "../../../types/pupil.types";
import { TestResultResponse } from "../../../types/test.types";
import { Task } from "../../../modules/tests/questions/single-choice-question/SingleChoiceQuestion";

// Здесь получаем число совпадений с ключом. В показатель IQ его переводит IntellectualPotentialResult по таблице.
export const calcIqTestScore = (tasks: Task[]) => {
    return tasks.reduce((score, task) => task.answer === task.userAnswer ? score + 1 : score , 0)
}
export const calcIqTestResult = (score: number, completionTimeSeconds: number) : TestResultResponse => {
    return {completionTimeSeconds: completionTimeSeconds, 
        psychParams: [{name: "iq_score", param: score}],
        testTypeName: "Intellectual-Potential"
    }
}
