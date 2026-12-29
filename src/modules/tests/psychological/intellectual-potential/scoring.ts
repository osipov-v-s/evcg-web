import { PupilResponse } from "../../../pupils/types/pupil.types";
import { TestResultResponse } from "../../../../shared/types/test.types";
import { Task } from "../../components/SingleChoiceQuestion/SingleChoiceQuestion";

export const calcIqTestScore = (tasks: Task[]) => {
    return tasks.reduce((score, task) => task.answer === task.userAnswer ? score + 1 : score , 0)
}
export const calcIqTestResult = (score: number, completionTimeSeconds: number) : TestResultResponse => {
    return {completionTimeSeconds: completionTimeSeconds, 
        psychParams: [{name: "iq_score", param: score}],
        testTypeName: "Intellectual-Potential"
    }
}