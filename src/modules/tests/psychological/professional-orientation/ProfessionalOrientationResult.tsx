import { calculateResults } from "../../../../services/tests/professional-orientation/scoring"
import { PsychResultRoute } from "../../results/ResultRoute"

export function ProfessionalOrientationResult() {
    return <PsychResultRoute stateKey="klimovTasks" calculate={(tasks: Parameters<typeof calculateResults>[0], completionTimeSeconds) => ({
        ...calculateResults(tasks), completionTimeSeconds,
    })} />
}
