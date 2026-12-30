import type { IconName } from "../../modules/ui/icon/Icon"
import type { Grade, PupilSubject } from "../../types/pupilSubject.types"

const math = "Математика и информатика"
const languages = "Языки и литература"
const science = "Естественные науки"
const society = "История и общество"
const arts = "Искусство и технологии"
const sport = "Физкультура и здоровье"
const other = "Другие предметы"
const groupOrder = [math, languages, science, society, arts, sport, other]

const subjectInfo = new Map<string, [group: string, icon: IconName]>([
    ["математика", [math, "ruler"]],
    ["алгебра", [math, "algebra"]],
    ["геометрия", [math, "triangle"]],
    ["информатика", [math, "laptop"]],
    ["основы ивт", [math, "screen"]],
    ["русский язык", [languages, "uppercase"]],
    ["литература", [languages, "book"]],
    ["родной язык", [languages, "edit"]],
    ["родная литература", [languages, "bookmark"]],
    ["иностранный язык", [languages, "globe"]],
    ["физика", [science, "atom"]],
    ["химия", [science, "flask"]],
    ["биология", [science, "leaf"]],
    ["география", [science, "map"]],
    ["астрономия", [science, "planet"]],
    ["история", [society, "history"]],
    ["история отечества", [society, "flag"]],
    ["всеобщая история", [society, "world"]],
    ["обществознание", [society, "team"]],
    ["черчение", [arts, "draft"]],
    ["изо", [arts, "palette"]],
    ["музыка", [arts, "music"]],
    ["труд", [arts, "tools"]],
    ["технология", [arts, "tools"]],
    ["физкультура", [sport, "ball"]],
    ["обж", [sport, "book"]],
])

export interface StudySubject {
    name: string
    group: string
    serverIndex: number
    icon: IconName
    data: PupilSubject
}

const levels = [5, 6, 7, 8, 9, 10, 11]

/** Нормализует название для подбора группы и иконки, сохраняя исходное имя для показа и отправки. */
function subjectKey(name: string) {
    const key = name.trim().replace(/\s+/g, " ").toLowerCase().replace(/ё/g, "е")
    if (key === "физическая культура" || key === "физра") return "физкультура"
    if (key === "изобразительное искусство") return "изо"
    if (key === "основы информатики и вычислительной техники") return "основы ивт"
    if (key === "история россии") return "история отечества"
    if (key === "основы безопасности жизнедеятельности" || key === "основы безопасности и защиты родины" || key === "обзр") return "обж"
    if (key === "английский язык" || key === "немецкий язык" || key === "французский язык") return "иностранный язык"
    return key
}

/** Приводит оценки к числам 3, 4 или 5, оставляет «н/а» и заменяет остальные значения пустой строкой. */
function normalizeGrade(grade: Grade | string | undefined): Grade {
    if (grade === "н/а") return grade
    const number = Number(grade)
    return number === 3 || number === 4 || number === 5 ? number : ""
}

/** Создаёт черновик с полями за все классы и запоминает позицию предмета в ответе сервера. */
function createSubject(saved: PupilSubject, serverIndex: number): StudySubject {
    const [group, icon] = subjectInfo.get(subjectKey(saved.name)) ?? [other, "book"] as const
    const answers = saved.pupilSubjectProfileDTO
    return {
        name: saved.name,
        group,
        icon,
        serverIndex,
        data: {
            name: saved.name,
            // Ищем по номеру класса, поскольку в ответе могут отсутствовать оценки за отдельные годы.
            grades: levels.map(classNumber => ({
                classNumber,
                grade: normalizeGrade(saved.grades?.find(item => Number(item.classNumber) === classNumber)?.grade),
            })),
            pupilSubjectProfileDTO: {
                interestLevel: answers?.interestLevel || "-",
                projectParticipationLevel: answers?.projectParticipationLevel || "-",
                contestParticipationLevel: answers?.contestParticipationLevel || "-",
                selectionProbabilityLevel: answers?.selectionProbabilityLevel || "-",
            },
        },
    }
}

/** Группирует только предметы с сервера, сохраняя их порядок внутри каждой группы. */
export function buildSubjects(saved: PupilSubject[]): StudySubject[] {
    return saved.map(createSubject).sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group))
}

/** Проверяет, есть ли хотя бы одна оценка, включая «н/а», или ответ в разделе «Занятия и планы». */
export function hasAnswers(data: PupilSubject) {
    return data.grades.some(item => item.grade !== "") ||
        Object.values(data.pupilSubjectProfileDTO).some(value => value !== "-")
}

/** Исключает из запроса служебные поля и пустые оценки. Пропущенные ответы о планах передаёт как «-». */
export function toPayload(items: StudySubject[]): PupilSubject[] {
    // Для отправки восстанавливаем порядок сервера, не меняя список на экране.
    const originalOrder = [...items].sort((a, b) => a.serverIndex - b.serverIndex)
    return originalOrder.map(({ data }) => ({
        ...data,
        grades: data.grades.filter(item => item.grade !== ""),
    }))
}
