// utils/convertData/transformSubjects.ts
import type { ExcelRow } from "../export/exportRowsToExcel"

export interface Grade {
    classNumber: number
    grade: string
}

export interface PupilSubjectProfileDTO {
    interestLevel?: string
    contestParticipationLevel?: string
    projectParticipationLevel?: string
    selectionProbabilityLevel?: string
}

export interface PupilSubject {
    name: string
    grades: Grade[]
    pupilSubjectProfileDTO?: PupilSubjectProfileDTO
}

export const transformSubjects = (subjects: PupilSubject[]): ExcelRow[] => {
    const classNumbers = Array.from(
        new Set(
            subjects.flatMap(subject =>
                (subject.grades ?? []).map(grade => grade.classNumber)
            )
        )
    ).sort((a, b) => a - b)

    return subjects.map(subject => {
        const row: ExcelRow = {
            "Предмет": subject.name,
        }

        for (const classNumber of classNumbers) {
            const grade = (subject.grades ?? []).find(
                g => g.classNumber === classNumber
            )
            row[`Класс ${classNumber}`] = grade?.grade ?? ""
        }

        row["Интерес"] =
            subject.pupilSubjectProfileDTO?.interestLevel ?? ""
        row["Участие в конкурсах"] =
            subject.pupilSubjectProfileDTO?.contestParticipationLevel ?? ""
        row["Участие в проектах"] =
            subject.pupilSubjectProfileDTO?.projectParticipationLevel ?? ""
        row["Вероятность выбора"] =
            subject.pupilSubjectProfileDTO?.selectionProbabilityLevel ?? ""

        return row
    })
}