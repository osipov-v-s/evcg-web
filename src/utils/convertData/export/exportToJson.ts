import { saveAs } from "file-saver";
<<<<<<<< HEAD:src/utils/convertData/export/exportToJson.ts
import { AccountsTests } from "../../../types/account/account";
========
import { AccountsTests } from "../../types/account.types";
>>>>>>>> uiRed:src/shared/lib/export/exportToJson.ts

export const exportToJson = <T>(data: T[], filename: string = "result") => {
    if (!data.length) {
        console.error("No data to export")
        throw new Error("No data to export check dates")
    }
    try {
        const jsonStr = JSON.stringify(data, null, 2)
        const blob = new Blob([jsonStr], { type: 'application/json' })
        saveAs(blob, filename.endsWith('.json') ? filename : `${filename}.json`)

    } catch (err) {
        console.error(err)
    }
}
