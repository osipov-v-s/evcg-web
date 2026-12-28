// utils/convertData/transformProfile.ts
import type { ExcelRow } from "../export/exportRowsToExcel"

export interface Profile {
    accountId: number
    pupilId?: number
    login: string
    name?: string
    surname?: string
    patronymic?: string
    birthday?: string
    school?: string
    classNumber?: number
    classLabel?: string
    gender?: string
    createdAt?: string
    createAt?: string
}

export const transformProfile = (profile: Profile): ExcelRow[] => [
    {
        "ID аккаунта": profile.accountId,
        "ID ученика": profile.pupilId ?? "",
        "Логин": profile.login,
        "Имя": profile.name ?? "",
        "Фамилия": profile.surname ?? "",
        "Отчество": profile.patronymic ?? "",
        "Дата рождения": profile.birthday ?? "",
        "Школа": profile.school ?? "",
        "Класс":
            profile.classNumber != null
                ? `${profile.classNumber}${profile.classLabel ?? ""}`
                : "",
        "Пол":
            profile.gender === "MALE"
                ? "Мужской"
                : profile.gender === "FEMALE"
                    ? "Женский"
                    : profile.gender ?? "",
        "Дата создания": profile.createdAt ?? profile.createAt ?? "",
    },
]