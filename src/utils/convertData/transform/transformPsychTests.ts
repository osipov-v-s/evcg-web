// utils/convertData/transformPsychTests.ts
import type { ExcelRow } from "../export/exportRowsToExcel"

export interface PsychParam {
    param: number
    name: string
}

export interface PsychTest {
    testTypeName: string
    completionTimeSeconds: number
    createdAt?: string
    psychParams?: PsychParam[]
}

export const transformPsychTests = (tests: PsychTest[]): ExcelRow[] => {
    const paramNames = Array.from(
        new Set(
            tests.flatMap(test =>
                (test.psychParams ?? []).map(param => param.name)
            )
        )
    )

    return tests.map(test => {
        const row: ExcelRow = {
            "Тип теста": test.testTypeName,
            "Время выполнения (сек)": test.completionTimeSeconds,
            "Дата прохождения": test.createdAt ?? "",
        }

        const params = new Map(
            (test.psychParams ?? []).map(param => [param.name, param.param])
        )

        for (const name of paramNames) {
            row[name] = params.get(name) ?? ""
        }

        return row
    })
}