import type { TestResultResponse } from "../../../../../types/test.types";
import type { Task } from "../../../../../modules/tests/questions/single-choice-question/SingleChoiceQuestion";

export const calculateResults = (tasks: Task[]): TestResultResponse => {
    const resultScore = tasks.reduce((result, task) => task.answer === task.userAnswer ? result + 1 : result, 0)
    return {
        completionTimeSeconds: 0,
        testTypeName: "Engineering-Thinking",
        psychParams: [{ name: "engineering_thinking_level", param: resultScore }]
    }
}
