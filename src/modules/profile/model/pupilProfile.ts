import { Temporal } from "@js-temporal/polyfill"
import { Gender } from "../../../shared/types/gender.types"
import type { PupilDTO } from "../../pupils/types/pupil.types"

export const grades = [5, 6, 7, 8, 9, 10, 11]
export const courses = [1, 2, 3, 4]
export const courseOffset = 11

export type ProfileDraft = Omit<PupilDTO, "gender"> & {
    gender: Gender | ""
    college: boolean
    // У колледжа свой черновик, поэтому смена типа не затирает школу, класс и букву.
    collegeName: string
    course: number
}

export function createDraft(pupil?: Partial<PupilDTO> | null): ProfileDraft {
    const classNumber = pupil?.classNumber ?? 0
    const college = classNumber > courseOffset
    return {
        ...pupil,
        name: pupil?.name ?? "",
        surname: pupil?.surname ?? "",
        patronymic: pupil?.patronymic ?? "",
        gender: pupil?.gender ?? "",
        birthday: pupil?.birthday?.slice(0, 10) ?? "",
        school: college ? "" : pupil?.school ?? "",
        schoolId: college ? undefined : pupil?.schoolId,
        classNumber: college ? 0 : classNumber,
        classLabel: college ? "" : pupil?.classLabel?.trim().toUpperCase() ?? "",
        college,
        collegeName: college ? pupil?.school ?? "" : "",
        course: college ? classNumber - courseOffset : 0,
        healthCondition: pupil?.healthCondition ?? "",
        nationality: pupil?.nationality ?? "",
        extraActivities: pupil?.extraActivities ?? "",
    }
}

export function latestBirthday() {
    return Temporal.Now.plainDateISO().subtract({ days: 1 }).toString()
}

// Одни и те же правила для входа в разделы и для сохранения формы.
export function validateProfile(draft: ProfileDraft): { error: string } | { data: PupilDTO } {
    const { college, collegeName, course, gender, birthday, ...rest } = draft

    if (gender !== Gender.MALE && gender !== Gender.FEMALE) return { error: "Выбери пол" }

    const surname = draft.surname.trim()

    const name = draft.name.trim()

    const patronymic = draft.patronymic.trim()

    if (surname.length < 2) return { error: "Укажи фамилию" }

    if (name.length < 2) return { error: "Укажи имя" }

    if (patronymic.length < 2) return { error: "Укажи отчество" }

    try {
        const date = Temporal.PlainDate.from(birthday)
        if (date.year < 1 || Temporal.PlainDate.compare(date, Temporal.Now.plainDateISO()) >= 0) {
            return { error: "Дата рождения должна быть раньше сегодняшнего дня" }
        }
    } catch {
        return { error: "Укажи дату рождения" }
    }

    // Сервер хранит оба типа в одних полях. В запрос попадают только данные выбранного типа.
    const school = (college ? collegeName : draft.school).trim()

    if (!school) return { error: college ? "Введи название колледжа" : "Выбери школу" }

    const classNumber = college ? courseOffset + course : draft.classNumber
    const classLabel = college ? "" : draft.classLabel.trim().toUpperCase()

    if (college) {
        if (!courses.includes(course)) return { error: "Выбери курс" }
    } else {
        if (!grades.includes(classNumber)) return { error: "Выбери класс" }
        if (!classLabel) return { error: "Выбери букву класса" }
    }

    return {
        data: {
            ...rest, gender, surname, name, patronymic, birthday, school, classNumber, classLabel,
            schoolId: college ? undefined : draft.schoolId,
        },
    }
}

export interface ProfileFieldsProps {
    draft: ProfileDraft
    update: (changes: Partial<ProfileDraft>) => void
    disabled: boolean
}
