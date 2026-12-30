import type { DropdownOption } from "../../../../shared/ui/DropdownField/DropdownField"
import type { Grade } from "../../types/pupilSubject.types"
import type { InterestLevelType, ParticipationLevelType, ProbabilityLevelType } from "../../types/pupilSubjectProfile.types"

export const gradeOptions: DropdownOption<Grade>[] = [
    { value: "", label: "—" },
    { value: 3, label: "3" },
    { value: 4, label: "4" },
    { value: 5, label: "5" },
    { value: "н/а", label: "н/а" },
]

// В вопросах о планах API обозначает отсутствие ответа дефисом, в оценках — пустой строкой.
const empty = { value: "-", label: "—" } as const
export const exam: DropdownOption<ProbabilityLevelType>[] = [
    empty,
    { value: "Точно нет", label: "Точно нет" },
    { value: "Мало вероятно", label: "Маловероятно" },
    { value: "Возможно", label: "Возможно" },
    { value: "Скорее да", label: "Скорее да" },
    { value: "Однозначно да", label: "Однозначно да" },
]
export const activities: DropdownOption<InterestLevelType>[] = [
    empty,
    { value: "Не занимаюсь дополнительно", label: "Не занимаюсь" },
    { value: "Занимаюсь редко", label: "Редко" },
    { value: "Занимаюсь регулярно, но немного", label: "Регулярно, но понемногу" },
    { value: "Занимаюсь регулярно", label: "Регулярно" },
    { value: "Занимаюсь очень активно", label: "Очень активно" },
]
export const participation: DropdownOption<ParticipationLevelType>[] = [
    empty,
    { value: "Не участвовал", label: "Не участвовал(а)" },
    { value: "Школьный", label: "Школьный" },
    { value: "Муниципальный", label: "Муниципальный" },
    { value: "Региональный", label: "Региональный" },
    { value: "Федеральный", label: "Федеральный" },
]
