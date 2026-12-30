import type { ExcelRow } from "../../../shared/lib/export/exportRowsToExcel"
import type { TestResultResponse } from "../../../shared/types/test.types"

export const transformPsychTests = (tests: TestResultResponse[]): ExcelRow[] => {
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
