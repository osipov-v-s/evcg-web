import type { Stage } from "../../../config/tests/testCatalog"
import type { VRTest } from "../../../types/vrTest.types"

// Каждый этап сохраняется двумя записями. Одна запись ещё не означает, что этап пройден.
export function getVrStage(results: VRTest[]): Stage {
    const motivation = results.filter(result => result.typeName === "motivation").length
    const knowledge = results.filter(result => result.typeName === "knowledge").length
    const completed = Math.min(motivation, knowledge)
    return completed >= 2 ? 2 : completed === 1 ? 1 : 0
}
