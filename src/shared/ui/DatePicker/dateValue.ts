import { Temporal } from "@js-temporal/polyfill"

export function displayDate(iso: string) {
    return iso.split("-").reverse().join(".")
}

export function parseDate(text: string) {
    if (!/^\d{2}\.\d{2}\.\d{4}$/.test(text)) return null
    const [day, month, year] = text.split(".").map(Number)
    if (!year) return null
    try {
        return Temporal.PlainDate.from({ year, month, day }, { overflow: "reject" })
    } catch {
        return null
    }
}

// При редактировании в середине поля сохраняем позицию курсора относительно цифр.
export function maskDate(raw: string, cursor: number) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return { text: displayDate(raw), caret: 10 }
    const digits = raw.replace(/\D/g, "").slice(0, 8)
    const text = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join(".")
    const count = raw.slice(0, cursor).replace(/\D/g, "").length
    const caret = count + Number(count > 2) + Number(count > 4)
    return { text, caret }
}
