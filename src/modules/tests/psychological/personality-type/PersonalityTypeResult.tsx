import type { PersonalityTypeTask } from "../../../../types/tests/personality-type/types"
import { PsychResultRoute } from "../../results/ResultRoute"

export function PersonalityTypeResult() {
    return <PsychResultRoute<PersonalityTypeTask> stateKey="hollandTasks" calculate={(tasks, completionTimeSeconds) => {
        const scores = new Map<string, number>()
        for (const task of tasks) {
            const type = task.options.find(option => option.id === task.userAnswer)?.type
            if (type) scores.set(type, (scores.get(type) ?? 0) + 1)
        }
        return {
            completionTimeSeconds,
            testTypeName: "Professional-Orientation-Holland",
            psychParams: Array.from(scores, ([name, param]) => ({ name, param })),
        }
    }} />
}
