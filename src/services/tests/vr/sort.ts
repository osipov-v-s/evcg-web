import { VRTest } from "../../../types/vrTest.types";
const TYPE_ORDER: Record<string, number> = {
    "motivation": 0,
    "knowledge": 1
}
// Для отображения объединяем соседние по дате записи одной профессии в пары.
// При неполной истории пара может содержать только одну запись. Этап для каталога определяет getVrStage.
export const toSession = (results: VRTest[]): VRTest[][] => {
    const sorted = [...results].sort(
        (a, b) => new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime()
    )
    const sessions: VRTest[][] = []
    for (let i = 0; i < sorted.length; i += 2)
        sessions.push(sorted.slice(i, i + 2))

    return sessions.map(session => [...session].sort((a, b) => TYPE_ORDER[a.typeName] - TYPE_ORDER[b.typeName]))
}

