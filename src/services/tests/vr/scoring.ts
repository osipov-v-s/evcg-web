import { VRTest } from "../../../types/vrTest.types"
import { ChainedResults } from "../../../modules/tests/vr/VrTestResultPage"

// Расчёт обеих частей предполагает, что id вариантов равны их номерам в списке, начиная с 1.
// Для мотивации берём вес конкретного варианта. Направление шкалы зависит от вопроса.
const calculateFirstStepResults = (tasks: any[]): number => {
    return tasks.reduce((sum, task) => sum += task.options[task.userAnswer - 1]?.score, 0)
}

// Каждая верная отметка приносит балл. За два верных варианта в одном вопросе начисляем два балла.
const calculateSecondStepResults = (tasks: any[]): number => {
    return tasks.reduce((sum: number, task: any) =>
        sum += task.userAnswers.reduce((taskSum: number, answer: number) => taskSum += task.options[answer - 1].correct ? 1 : 0
            , 0)
        , 0)
}

export const calcResults = (chained: ChainedResults, professionId: number): VRTest[] => {
    return [
        {
            // Для мотивации сохраняем формулировку вопроса и выбранный ответ вместе с его весом.
            professionId: professionId,
            typeName: "motivation",
            completionTimeSeconds: chained.testFirstStep.completionTimeSeconds,
            score: calculateFirstStepResults(chained.testFirstStep.tasks),
            answers: chained.testFirstStep.tasks.map(task => ({
                answerScore: task.options[task.userAnswer - 1]?.score,
                answerText: task.options[task.userAnswer - 1]?.text,
                questionText: task.text
            }))
        },
        {
            professionId: professionId,
            typeName: "knowledge",
            completionTimeSeconds: chained.testSecondStep.completionTimeSeconds,
            score: calculateSecondStepResults(chained.testSecondStep.tasks),
            answers: [], // В записи знаний передаём итоговый балл без списка ответов.
        }
    ]
}
