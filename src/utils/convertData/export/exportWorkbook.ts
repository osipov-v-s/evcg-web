// utils/convertData/exportWorkbook.ts
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"
import type { ExcelRow } from "./exportRowsToExcel"
import type { ExportFormat } from "./exportData"

export interface ExportSheet {
    name: string
    rows: ExcelRow[]
}

const safeSheetName = (name: string): string => {
    const cleaned = name.replace(/[\\/?*\[\]:]/g, "").trim().slice(0, 31)
    return cleaned || "Sheet"
}

export const exportWorkbook = (
    sheets: ExportSheet[],
    format: ExportFormat,
    filename: string
): void => {
    if (format === "json") {
        const payload = sheets.reduce<Record<string, ExcelRow[]>>((acc, sheet) => {
            acc[sheet.name] = sheet.rows
            return acc
        }, {})

        const blob = new Blob([JSON.stringify(payload, null, 2)], {
            type: "application/json",
        })
        saveAs(blob, filename.endsWith(".json") ? filename : `${filename}.json`)
        return
    }

    const workbook = XLSX.utils.book_new()

    for (const sheet of sheets) {
        const worksheet = sheet.rows.length
            ? XLSX.utils.json_to_sheet(sheet.rows)
            : XLSX.utils.aoa_to_sheet([["Нет данных"]])

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            safeSheetName(sheet.name)
        )
    }

    const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" })
    const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    })

    saveAs(blob, filename.endsWith(".xlsx") ? filename : `${filename}.xlsx`)
}