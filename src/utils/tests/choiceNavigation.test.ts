import { firstQuestion, move } from "./choiceNavigation"

describe("Переходы между заданиями с одним ответом", () => {
    it("после ответа на пропуск возвращает к исходному вопросу и сохраняет остальные пропуски", () => {
        const second = move(firstQuestion, "skip", 4)
        const third = move(second, "skip", 4)
        const review = move(third, "review", 4)

        expect(review).toMatchObject({ index: 0, returnTo: 2 })
        const resumed = move(review, "answer", 4)
        expect(resumed).toEqual({ index: 2, skipped: new Set([1]) })
        expect(move(resumed, "review", 4).index).toBe(1)
        expect(firstQuestion.skipped.size).toBe(0)
    })

    it("при возврате без ответа не снимает отметку о пропуске", () => {
        const last = move(firstQuestion, "skip", 2)
        const review = move(last, "review", 2)
        expect(move(review, "back", 2)).toEqual(last)
        expect(move(review, "skip", 2)).toEqual(last)
    })

    it("не выходит за границы теста и оставляет последний ответ доступным для исправления", () => {
        expect(move(firstQuestion, "back", 2)).toEqual(firstQuestion)
        const last = move(firstQuestion, "answer", 2)
        expect(move(last, "answer", 2)).toEqual(last)
        expect(move(last, "review", 2)).toEqual(last)
        expect(move(last, "back", 2)).toEqual(firstQuestion)
    })
})
