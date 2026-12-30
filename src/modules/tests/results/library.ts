import { testApi } from "../../../api/psychologicalTestApi"
import { specialistsAPI } from "../../../api/specialistApi"
import { vrTestApi } from "../../../api/vrTestApi"
import { testsList, type TestItem } from "../../../config/tests/testCatalog"
import { getVrStage } from "../../../services/tests/vr/getVrStage"
import type { TestResultResponse } from "../../../types/test.types"
import type { VRTest } from "../../../types/vrTest.types"

export interface PsychEntry {
    key: string
    label: string
    date?: string
    item: TestItem
    result: TestResultResponse
}

export interface VrEntry {
    key: string
    label: string
    date?: string
    professionId: number
    stage: number
    records: VRTest[]
}

export type Entry = PsychEntry | VrEntry

export function psychKey(item: TestItem) {
    return item.pathResults.split("/")[2]
}

export function asPsychEntry(item: TestItem, result: TestResultResponse): PsychEntry {
    return { key: psychKey(item), label: item.label, date: result.createdAt, item, result }
}

export async function loadPsych(token: string): Promise<PsychEntry[]> {
    const results = await testApi.getRecentTests(token)
    return testsList.flatMap(item => {
        const result = results[item.name]
        return result ? [asPsychEntry(item, result)] : []
    })
}

export function timestamp(date?: string) {
    return date ? Date.parse(date) || 0 : 0
}

export function formatDate(date?: string) {
    if (!date || !Number.isFinite(Date.parse(date))) return ""
    return new Date(date).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }).replace(/ г\.$/, "")
}

// История остаётся и у закрытых профессий.
export async function loadVr(token: string, directId?: string): Promise<VrEntry[]> {
    const [records, professions, direct] = await Promise.all([
        vrTestApi.getMyTests(token).catch(error => {
            if (!directId) throw error
            return null
        }),
        specialistsAPI.getProfessions().catch(() => []),
        directId ? vrTestApi.getMyTestsByProfessionId(token, directId).catch(() => null) : null,
    ])
    if (!records && !direct) throw new Error("Не удалось загрузить результаты VR")
    const groups = new Map<number, VRTest[]>()
    for (const record of records ?? []) {
        const id = Number(record.professionId)
        if (!groups.has(id)) groups.set(id, [])
        groups.get(id)!.push(record)
    }
    if (direct?.length) groups.set(Number(directId), direct)
    return Array.from(groups, ([professionId, tests]) => {
        tests.sort((a, b) => timestamp(a.createdAt) - timestamp(b.createdAt))
        const label = professions.find(p => p.id === professionId)?.name
            || tests.find(t => t.professionName)?.professionName || "Профессия №" + professionId
        return {
            key: "vr-" + professionId, label, professionId, records: tests,
            date: tests[tests.length - 1].createdAt,
            stage: getVrStage(tests),
        }
    }).sort((a, b) => timestamp(b.date) - timestamp(a.date))
}
