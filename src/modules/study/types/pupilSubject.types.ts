import type { PupilSubjectProfile } from "./pupilSubjectProfile.types"

export interface PupilSubject {
    name: string
    grades: PupilGrade[]
    pupilSubjectProfileDTO: PupilSubjectProfile
}

export interface PupilGrade {
    grade: Grade
    classNumber: number
}

export type Grade = "н/а" | "" | 3 | 4 | 5