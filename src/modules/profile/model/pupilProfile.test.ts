import { Gender } from "../../../shared/types/gender.types"
import { createDraft, validateProfile } from "./pupilProfile"

const personal = {
    name: "Анна", surname: "Орлова", patronymic: "Олеговна",
    gender: Gender.FEMALE, birthday: "2010-03-20",
}
const school = { school: "Школа № 7", schoolId: 7, classNumber: 11, classLabel: "Б" }

describe("Учёба в профиле ученика", () => {
    it("по умолчанию открывает школу и требует выбрать её", () => {
        const draft = createDraft(personal)
        expect(draft.college).toBe(false)
        expect(validateProfile(draft)).toEqual({ error: "Выбери школу" })
    })

    it("при возврате к школе сохраняет её данные и исключает черновик колледжа из запроса", () => {
        const draft = createDraft({ ...personal, ...school })
        const college = { ...draft, college: true, collegeName: "Колледж № 3", course: 2 }

        expect(validateProfile(college)).toMatchObject({
            data: { school: "Колледж № 3", schoolId: undefined, classNumber: 13, classLabel: "" },
        })
        expect(validateProfile({ ...college, college: false })).toEqual(validateProfile(draft))
    })

    it.each([1, 2, 3, 4])("сохраняет ранее загруженный колледж и курс %i при правке личных данных", course => {
        const saved = { school: "Колледж № 3", classNumber: 11 + course, classLabel: "" }
        const draft = createDraft({ ...personal, ...saved })
        expect(draft).toMatchObject({ college: true, collegeName: saved.school, course })
        const result = validateProfile({ ...draft, name: "Елена" })
        expect(result).toMatchObject({ data: { ...saved, name: "Елена" } })
        if ("data" in result) {
            expect(result.data).not.toHaveProperty("collegeName")
            expect(result.data).not.toHaveProperty("course")
        }
        expect(validateProfile({ ...draft, college: false })).toEqual({ error: "Выбери школу" })
    })
})
