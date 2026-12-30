import { calcResults } from "./scoring"
import { getVrStage } from "./getVrStage"

describe("Результаты двух частей VR", () => {
    const results = calcResults({
        testFirstStep: {
            tasks: [{ text: "Вопрос", options: [{ score: -2 }, { text: "Ответ", score: 2 }], userAnswer: 2 }],
            completionTimeSeconds: 16,
        },
        testSecondStep: {
            tasks: [{ options: [{ correct: true }, { correct: false }, { correct: true }], userAnswers: [2, 3] }],
            completionTimeSeconds: 38,
        },
    }, 7)

    it("сохраняет профессию, отдельное время и баллы каждой части", () => {
        expect(results).toEqual([
            {
                professionId: 7, typeName: "motivation", completionTimeSeconds: 16, score: 2,
                answers: [{ questionText: "Вопрос", answerText: "Ответ", answerScore: 2 }]
            },
            { professionId: 7, typeName: "knowledge", completionTimeSeconds: 38, score: 1, answers: [] },
        ])
    })

    it("учитывает только этапы, где есть и мотивация, и знания", () => {
        expect(getVrStage([results[0]])).toBe(0)
        expect(getVrStage([results[1]])).toBe(0)
        expect(getVrStage(results)).toBe(1)
        expect(getVrStage([...results, ...results])).toBe(2)
    })
})
