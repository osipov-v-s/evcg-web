// id передаётся при запуске. Для интеллектуального потенциала он также задаёт имя файла и ключ в JSON.
export interface TestForm {
    id: string
    label: string
}

export const temperamentForms: TestForm[] = [
    { id: "A", label: "Форма A" },
    { id: "B", label: "Форма B" },
]

export const intellectualPotentialForms: TestForm[] = [
    { id: "iqTestFormA", label: "Форма A" },
    { id: "iqTestFormB", label: "Форма B" },
]
